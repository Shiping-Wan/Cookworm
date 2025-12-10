const express = require("express");
const router = express.Router();

const Text = require("../models/text");
const Flavor = require("../models/flavor");
const Texture = require("../models/texture");

async function tagsToIds(collection, fieldName, rawQuery) {
    // If there is no `req.query.textures` or `req.query.flavors`, i.e no raw query parameters, return empty array.
    if (!rawQuery) {
        return [];
    }

    // Turn the tags names into an array, such as "sour,sweet" --> ["sour", "sweet"]
    const tagNames = rawQuery
        .split(",")
        .map(name => name.trim())
        .filter(Boolean);

    if (!tagNames.length) {
        return [];
    }

    // Get an array of the corresponding object IDs for all the tags
    // e.g. ["sour", "sweet"] --> [{_id: aaa111}, {_id: bbb222}]
    const objectIDs = await collection.find({[fieldName]: { $in: tagNames }}).select("_id");

    // Return an array consisting of only the IDs, IN THE TYPE OF OBJECT ID.
    // e.g. [{_id: aaa111}, {_id: bbb222}] --> [aaa111, bbb222]
    return objectIDs.map(docs => docs._id);
}


router.get("/api/v1/search", async function (req, res, next) {
    try {
        const searchPrompt = (req.query.search || "").trim();

        // Prevent negative page input from query
        const page = Math.max(1, parseInt(req.query.page) || 1);

        const PREVIEW_LENGTH = 120;
        const LIMIT = 5;
        const SKIP = (page - 1) * LIMIT;
        const typeFilter = req.query.type;

        const flavorIds = await tagsToIds(
            Flavor,
            "flavor",
            req.query.flavors
        );

        const textureIds = await tagsToIds(
            Texture,
            "texture",
            req.query.textures
        );

        // Build $match for the aggregation pipeline later - for searching and filtering logic
        const match = {};

        if (typeFilter) {
            if (typeFilter !== "text" && typeFilter !== "recipe") {
                return res.status(400).json({error: "Invalid type. Only text and recipe allowed!"});
            }
            match.type = typeFilter;
        }

        if (searchPrompt) {
            match.title = { $regex: searchPrompt, $options: "i" };
        }

        if (flavorIds && flavorIds.length) {
            match.flavorProfiles = { $all: flavorIds };
        }

        if (textureIds && textureIds.length) {
            match.textures = { $all: textureIds };
        }

        // Aggregation pipeline
        const pipeline = [
            {
                // Add all the fields needed for displaying the search results
                $addFields: {
                    type: { $literal: "text" },
                    title: "$textTitle",
                    preview: { $substrCP: ["$textBody", 0, PREVIEW_LENGTH] },
                    sourceId: "$_textId"
                }
            },
            {
                $unionWith: {
                    coll: "recipes",
                    pipeline: [
                        {
                            $addFields: {
                                type: { $literal: "recipe" },
                                title: "$recipeTitle",
                                preview: { $substrCP: ["$instructions", 0, PREVIEW_LENGTH] },
                                sourceId: "$_recipeId"
                            }
                        }
                    ]
                }
            },

            // Apply search + filters
            { $match: match },

            // Sort the items in title's alphabetical order
            { $sort: { title: 1 } },

            // Facet is used to get the total count of the contents and calculate pagination-related data
            // https://www.mongodb.com/docs/manual/reference/operator/aggregation/facet/
            {
                $facet: {
                    totalCount: [{ $count: "count" }],
                    data: [{ $skip: SKIP }, { $limit: LIMIT }]
                }
            }
        ];

        // Run aggregation pipeline on the Text (Text union with Recipe)
        const pipelineResults = await Text.aggregate(pipeline).exec();

        // pipelineResults is an array with a single element (the facet result)
        // which consists of two fields: totalCount - an array with the element `count`, and data - an array of all documents
        const facet = pipelineResults[0] || { totalCount: [], data: [] };

        // Extract the totalCount from facet
        // facet.totalCount[0].count should return the actual count number, but if there is no element in the totalCount
        // then the program will break. So, for safety, facet.totalCount[0] is needed in case of facet.totalCount = []
        const totalCount = (facet.totalCount[0] && facet.totalCount[0].count) || 0;

        // Extract the data from facet
        const results = facet.data || [];

        // HATEOAS: Create succeeding link for each item to direct it to its content page
        const HATEOASResults = results.map(item => {
            let link;

            if (item.type === "text") {
                link = `/texts/${item.sourceId}`; // no /api/v1 prefix needed, because in frontend, that is already in our Api.vue
            } else if (item.type === "recipe") {
                link = `/recipes/${item.sourceId}`;
            }

            // Return everything else as it is, but add the `contentPageLink` field in the response
            return {
                ...item,
                contentPageLink: link
            };
        });

        return res.status(200).json({
            page: page,
            limit: LIMIT,
            totalPages: Math.ceil(totalCount / LIMIT),
            totalCount: totalCount,
            results: HATEOASResults
        });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
