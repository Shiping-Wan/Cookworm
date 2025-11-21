const express = require("express");
const router = express.Router();

const Text = require("../models/text");
const Recipe = require("../models/recipe");
const User = require('../models/user');

// Patch here will update the likes on a text. 
// If the user hasn't liked the content before it adds the user email to the list likes.
// If the user has liked the content then it removes their email from the list.
router.patch("/api/v1/texts/:contentId/likes", async function(req, res, next){
    const contentId = req.params.contentId;
    if (isNaN(contentId)) {
        return res.status(400).json({error : "ID must be a number!"});
    }

    try {
        const likedText = await Text.findOne({_textId : contentId}).exec();
        const email = req.body.user;
        const user = await User.findOne({ email }).exec();

        if (!likedText) {
            return res.status(404).json({error: "No content found with that ID!"});
        }

        if (!email) {
            return res.status(400).json({error: "Missing email!"});
        }

        if (!user) {
            return res.status(404).json({error: "User not found!"});
        }

        const likes = likedText.likedBy;
        if (!likes.includes(user.email)) {
            likes.push(user.email);
            likedText.likedBy = likes;
            await likedText.save();
            return res.status(200).json({message : "Like successfully added!"});
        }
        else {
            const index = likes.indexOf(user.email);
            likes.splice(index, 1);
            likedText.likedBy = likes;
            await likedText.save();
            return res.status(200).json({message : "Like successfully removed!"});
        }

    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Patch here will update the likes on a recipe and works the same way as described in the above patch endpoint.
// These endpoints are separate to solve the issue that arises if both a text and recipe exists with the same content ID.
router.patch("/api/v1/recipes/:contentId/likes", async function(req, res, next){
    const contentId = req.params.contentId;
    if (isNaN(contentId)) {
        return res.status(400).json({error : "ID must be a number!"});
    }

    try {
        const likedRecipe = await Recipe.findOne({_recipeId : contentId}).exec();
        const email = req.body.user;
        const user = await User.findOne({ email }).exec();

        if (!likedRecipe) {
            return res.status(404).json({error: "No content found with that ID!"});
        }

        if (!email) {
            return res.status(400).json({error: "Missing email!"});
        }

        if (!user) {
            return res.status(404).json({error: "User not found!"});
        }

        const likes = likedRecipe.likedBy;
        if (!likes.includes(user.email)) {
            likes.push(user.email);
            likedRecipe.likedBy = likes;
            await likedRecipe.save();
            return res.status(200).json({message : "Like successfully added!"});
        }
        else {
            const index = likes.indexOf(user.email);
            likes.splice(index, 1);
            likedRecipe.likedBy = likes;
            await likedRecipe.save();
            return res.status(200).json({message : "Like successfully removed!"});
        }

    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// This endpoint gets the list of likes on a specific text and counts the amount of likes.
router.get("/api/v1/texts/:contentId/likes", async function(req, res, next){
    const contentId = req.params.contentId;
    if (isNaN(contentId)) {
        return res.status(400).json({error : "ID must be a number!"});
    }

    try {
        const likedText = await Text.findOne({_textId : contentId}).exec();

        if (!likedText) {
            return res.status(404).json({error: "No content found with that ID!"});
        }

        const numberOfLikes = likedText.likedBy.length;
        return res.status(200).json({message : "Likes successfully counted!", likes : numberOfLikes});

    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// This endpoint gets the list of likes on a specific recipe and counts the amount of likes.
router.get("/api/v1/recipes/:contentId/likes", async function(req, res, next){
    const contentId = req.params.contentId;
    if (isNaN(contentId)) {
        return res.status(400).json({error : "ID must be a number!"});
    }

    try {
        const likedRecipe = await Recipe.findOne({_recipeId : contentId}).exec();

        if (!likedRecipe) {
            return res.status(404).json({error: "No content found with that ID!"});
        }

        const numberOfLikes = likedRecipe.likedBy.length;
        return res.status(200).json({message : "Likes successfully counted!", likes : numberOfLikes});

    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

module.exports = router;
