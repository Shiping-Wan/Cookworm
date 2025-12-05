const express = require("express");
const router = express.Router();

const Text = require("../models/text");
const Recipe = require("../models/recipe");

// Get all recipes that match a specific text's flavor and texture tags
router.get("/api/v1/recommendations/:textId/recipes", async function(req, res, next) {
    try {
        const textId = req.params.textId;
        if (isNaN(textId)) {
            // HTTP status code: 400 Malformed request syntax
            return res.status(400).json({error : "ID must be a number!"});
        }

        const text = await Text.findOne({_textId : textId}).exec();
        if (!text) {
            return res.status(404).json({error : "No literature found with that ID!"});
        }

        const recipes = await Recipe.find({ flavorProfiles : text.flavorProfiles, textures : text.textures})
        if (!recipes.length) {
            // Using a 200 status code here, because it is not an error if a content has no matches.
            // The message will be displayed in the recommendations window in the frontend instead.
            return res.status(200).json({message : "Sadly we couldn't find any matching recipes for this literature!"});
        }
        else {
            return res.status(200).json({message : "Here is a list of recipes that match this literature:", recipes : recipes});
        }
    } catch (err) {
        next(err);
    }
});

// Get all texts that match a specific recipe's flavor and texture tags
router.get("/api/v1/recommendations/:recipeId/texts", async function(req, res, next) {
    try {
        const recipeId = req.params.recipeId;
        if (isNaN(recipeId)) {
            return res.status(400).json({error : "ID must be a number!"});
        }

        const recipe = await Recipe.findOne({_recipeId : recipeId}).exec();
        if (!recipe) {
            return res.status(404).json({error : "No recipe found with that ID!"});
        }

        const texts = await Text.find({ flavorProfiles : recipe.flavorProfiles, textures : recipe.textures})
        if (!texts.length) {
            return res.status(200).json({message : "Sadly we couldn't find any matching literature for this recipe!"});
        }
        else {
            return res.status(200).json({message : "Here is a list of literature that match this recipe:", texts : texts});
        }
    } catch (err) {
        next(err);
    }
});

module.exports = router;
