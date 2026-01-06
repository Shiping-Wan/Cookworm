const express = require("express");
const router = express.Router();

const Vote = require("../models/vote");
const Text = require("../models/text");
const Recipe = require("../models/recipe");

const { requireAuth } = require("../middleware/requireAuth");

function normalizeVoteStats(voteStats) {
    let obj;

    // If voteStats is a Mongoose document, it will have a build-in toObject() method.
    if (voteStats && typeof voteStats.toObject === "function") {
        // Convert Mongoose object into a plain JavaScript object
        obj = voteStats.toObject();
    } else {
        // If it is already a plain JavaScript object, use it directly
        obj = voteStats;
    }

    return {
        totalVotes: obj.totalVotes || 0,
        // Convert Mongoose Map of flavors into an object OR null if non-existent
        flavors: Object.fromEntries(obj.flavors || []),
        // Convert Mongoose Map of textures into an object OR null if non-existent
        textures: Object.fromEntries(obj.textures || [])
    };
}


async function handleVote(req, res, next, contentType) {
    try {
        const userId = req.user._id;

        let contentId;
        let Schema;
        let IdField;

        if (contentType === "texts") {
            contentId = Number(req.params.textId);
            Schema = Text;
            IdField = "_textId";
        } else if (contentType === "recipes") {
            contentId = Number(req.params.recipeId);
            Schema = Recipe;
            IdField = "_recipeId";
        } else {
            return res.status(400).json({ error: "Invalid content type!" });
        }

        const content = await Schema.findOne({ [IdField]: contentId })
        if (!content) {
            return res.status(404).json({ error: "Content not found!" })
        }

        const flavor = req.body.flavorId || null;
        const texture = req.body.textureId || null;

        if (!flavor && !texture) {
            return res.status(400).json({ error: "Must vote for at least one: flavor or texture!" });
        }

        const existingVote = await Vote.findOne({
            user: userId,
            contentType: contentType,
            contentId: contentId
        });

        // The MongoDB $inc operator increments a field by a specified value.
        // Using inc (increment) and dec (decrement) can help us to build instructions we will use later.
        // https://www.mongodb.com/docs/manual/reference/operator/update/inc/
        const inc = {};
        const dec = {};

        if (!existingVote) { // No previous vote exists
            await Vote.create({
                user: userId,
                contentType: contentType,
                contentId: contentId,
                flavor: flavor,
                texture: texture
            });
            // Increment the total votes because it is a new vote.
            inc["voteStats.totalVotes"] = 1;

            if (flavor) {
                inc[`voteStats.flavors.${flavor}`] = 1;
            }
            if (texture) {
                inc[`voteStats.textures.${texture}`] = 1;
            }
        } else { // If there is an existing vote, which means this user has voted before.
            // If the user sent in a flavor AND (they never voted for a flavor before OR they voted for a different flavor before)
            if (flavor && (!existingVote.flavor || existingVote.flavor.toString() !== flavor)) {
                if (existingVote.flavor) {
                    // Subtract one vote from a specific flavor
                    dec[`voteStats.flavors.${existingVote.flavor}`] = -1;
                }
                inc[`voteStats.flavors.${flavor}`] = 1;
                existingVote.flavor = flavor;
            }
            // If the user sent in a texture AND (they never voted for a texture before OR they voted for a different texture before)
            if (texture && (!existingVote.texture || existingVote.texture.toString() !== texture)) {
                if (existingVote.texture) {
                    // Subtract one vote from a specific texture
                    dec[`voteStats.textures.${existingVote.texture}`] = -1;
                }
                inc[`voteStats.textures.${texture}`] = 1;
                existingVote.texture = texture;
            }

            await existingVote.save();
        }

        // Build the MongoDB update instruction using $inc operator
        const update = {};
        if (Object.keys(inc).length || Object.keys(dec).length) {
            update.$inc = { ...dec, ...inc };
        }

        const updated = await Schema.findOneAndUpdate(
            { [IdField]: contentId },
            update,
            { new: true }
        );

        const voteStats = normalizeVoteStats(updated.voteStats);

        const io = req.app.get("io");
        // Real-time update to frontend using WebSocket
        if (io) {
            io.to(`${contentType}:${contentId}`).emit(
                "vote:update",
                updated.voteStats
            );
        }

        return res.status(200).json({
            message: "Vote updated",
            voteStats
        });
    } catch (err) {
        next(err);
    }
}

router.post(
    "/api/v1/texts/:textId/votes",
    requireAuth,
    (req, res, next) => handleVote(req, res, next, "texts")
);

router.post(
    "/api/v1/recipes/:recipeId/votes",
    requireAuth,
    (req, res, next) => handleVote(req, res, next, "recipes")
);

router.get("/api/v1/:contentType/:contentId/my-votes", requireAuth,
    async (req, res, next) => {
        try {
            const vote = await Vote.findOne({
                user: req.user._id,
                contentType: req.params.contentType,
                contentId: Number(req.params.contentId)
            })
            // Return 200 because not having an existing vote is not an error
            // If there is a vote, return the voted flavor and texture. If not, return null.
            return res.status(200).json({
                flavor: vote?.flavor || null,
                texture: vote?.texture || null
            });
        } catch (err) {
            next(err);
        }
    }
);

router.delete(
    "/api/v1/votes",
    requireAuth,
    async function(req, res, next) {
        try{
            await Vote.deleteMany({}).exec();
            return res.status(200).json({message: "All users deleted!"});
    } catch (err) {
        next(err);
    }
});

module.exports = router;
