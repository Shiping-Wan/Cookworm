const express = require("express");
const router = express.Router();

const Vote = require("../models/vote");
const Text = require("../models/text");
const Recipe = require("../models/recipe");

const { requireAuth } = require("../middleware/requireAuth");

// Shared vote handler
async function handleVote(req, res, next, contentType) {
    try {
        const userId = req.user._id;

        let contentId;
        let Schema;
        let IdField;

        if (contentType === "Text") {
            contentId = Number(req.params.textId);
            Schema = Text;
            IdField = "_textId";
        } else if (contentType === "Recipe") {
            contentId = Number(req.params.recipeId);
            Schema = Recipe;
            IdField = "_recipeId";
        } else {
            return res.status(400).json({ error: "Invalid content type" });
        }

        const flavor = req.body.flavorId || null;
        const texture = req.body.textureId || null;

        if (!flavor && !texture) {
            return res.status(400).json({ error: "Must vote for at least one: flavor or texture" });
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

        // If there is an existing vote, which means this user has voted before.
        // We first undo the old vote (dec), and then apply the new vote.
        if (existingVote) {
            if (existingVote.flavor) {
                // Subtract one vote from a specific flavor
                dec[`voteStats.flavors.${existingVote.flavor}`] = -1;
            }
            if (existingVote.texture) {
                // Subtract one vote from a specific texture
                dec[`voteStats.textures.${existingVote.texture}`] = -1;
            }

            existingVote.flavor = flavor;
            existingVote.texture = texture;
            await existingVote.save();
        } else { // No previous vote exists
            await Vote.create({
                user: userId,
                contentType: contentType,
                contentId: contentId,
                flavor: flavor,
                texture: texture
            });
            // Increment the total votes because it is a new vote.
            inc["voteStats.totalVotes"] = 1;
        }

        // Apply the changes to both re-vote situation and new vote situation.
        if (flavor) {
            inc[`voteStats.flavors.${flavor}`] =
                (inc[`voteStats.flavors.${flavor}`] || 0) + 1;
        }

        if (texture) {
            inc[`voteStats.textures.${texture}`] =
                (inc[`voteStats.textures.${texture}`] || 0) + 1;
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

        if (!updated) {
            return res.status(404).json({ error: "Content not found" });
        }

        const io = req.app.get("io");
        // Real-time update to frontend using WebSocket
        if (io) {
            io.to(`${contentType}:${contentId}`).emit(
                "vote:update",
                updated.voteStats
            );
        }

        return res.status(200).json(updated.voteStats);
    } catch (err) {
        next(err);
    }
}

router.post(
    "/api/v1/texts/:textId/vote",
    requireAuth,
    (req, res, next) => handleVote(req, res, next, "Text")
);

router.post(
    "/api/v1/recipes/:recipeId/vote",
    requireAuth,
    (req, res, next) => handleVote(req, res, next, "Recipe")
);

module.exports = router;
