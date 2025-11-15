var express = require("express");
var router = express.Router();

var Text = require("../models/text");

//get all texts
router.get("/api/v1/texts", async function(req, res, next) {
    try {
        const Texts = await Text.find();
        res.status(200).json({"texts" : Texts});
    } catch (error) {
        next(error);
    }
});

//get specific text
router.get("/api/v1/texts/:textId", async function(req, res) {
    const textId = req.params.textId;
    
    try {
        var text = await Text.findById(textId);
        return res.json(text);
    } catch (error) {
        return res.status(404).json({"message" : "There is no text with that ID!"})
    }
})

//post new text
router.post("/api/v1/texts", async function(req, res, next) {
    var wordCount = req.body.textBody.split(" ").length;

    var newText = new Text({
        "textTitle" : req.body.textTitle,
        "textBody" : req.body.textBody,
        "textLength" : wordCount,
        "releaseDate" : req.body.releaseDate,
        "author" : req.body.author,
        "flavorProfiles" : req.body.flavorProfiles,
        "textures" : req.body.textures
    });    

    try {
        await newText.save();
    } catch (error) {
        next(error);
    }

    res.status(201).json(newText);
});

//Put specific text (replace everything)
router.put("/api/v1/texts/:textId", async function(req, res, next){
    const textId = req.params.textId;
    
    try {
        const updatedText = await Text.findById(textId);
        var wordCount = req.body.textBody.split(" ").length;

        updatedText.textTitle = req.body.textTitle;
        updatedText.textBody = req.body.textBody;
        updatedText.textLength = wordCount;
        updatedText.releaseDate = req.body.releaseDate;
        updatedText.author = req.body.author;
        updatedText.flavorProfiles = req.body.flavorProfiles;
        updatedText.textures = req.body.textures;

        await updatedText.save();
        res.status(200).json(updatedText);
    } catch (error) {
        next(error);
    }
});

//Patch specific text (replace only selected parts)
router.patch("/api/v1/texts/:textId", async function(req, res, next){
    const textId = req.params.textId;
    
    try {
        const updatedText = await Text.findById(textId);

        if (req.body.textBody === undefined) {
            var wordCount = updatedText.textLength;
        } else {
            var wordCount = req.body.textBody.split(" ").length;
        }

        updatedText.textTitle = (req.body.textTitle || updatedText.textTitle);
        updatedText.textBody = (req.body.textBody || updatedText.textBody);
        updatedText.textLength = wordCount;
        updatedText.releaseDate = (req.body.releaseDate || updatedText.releaseDate);
        updatedText.author = (req.body.author || updatedText.author);
        updatedText.flavorProfiles = (req.body.flavorProfiles || updatedText.flavorProfiles);
        updatedText.textures = (req.body.textures || updatedText.textures);

        await updatedText.save();
        res.status(200).json(updatedText);
    } catch (error) {
        next(error);
    }
});

//Delete all texts
router.delete("/api/v1/texts", async function (req, res, next) {
    try {
        await Text.deleteMany();
        res.status(200).json({"message" : "Collection deleted!"});
    } catch (error) {
        next(error);
    } 
});

//Delete specific text by ID
router.delete("/api/v1/texts/:textId", async function (req, res, next) {
    const textId = req.params.textId;

    try {
        const deletedText = await Text.findByIdAndDelete(textId);
        res.status(200).json(deletedText);
    } catch (error) {
        next(error);
    } 
});

module.exports = router;