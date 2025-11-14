var express = require("express");
var router = express.Router();

var Text = require("../models/text");

//get all texts
router.get("/api/texts", async function(req, res, next) {
    try {
        const Texts = await Text.find();
    } catch (error) {
        next(error);
    }
    
    res.status(200).json({"texts" : Texts});
});

//get specific text
router.get("/api/texts/:textId", async function(req, res) {
    const textId = req.params.textId;
    
    try {
        var text = await Text.findById(textId);
        return res.json(text);
    } catch (error) {
        return res.status(404).json({"message" : "There is no text with that ID!"})
    }
})

//post new text
router.post("/api/texts", async function(req, res, next) {
    var newText = new Text({
        "textTitle" : req.body.textTitle,
        "textBody" : req.body.textBody,
        "textLength" : req.body.textLength,
        "releaseDate" : req.body.releaseDate,
        "author" : req.body.author,
        "flavorProfile" : req.body.flavorProfile,
        "texture" : req.body.texture
    });    

    try {
        await newText.save();
    } catch (error) {
        next(error);
    }

    res.status(201).json(newText);
});

//Put specific text (replace everything)
router.put("/api/texts/:textId", async function(res, req, next){
    const textId = req.params.textId;
    
    try {
        const updatedText = await Text.findById(textId);

        updatedText.textTitle = req.body.textTitle;
        updatedText.textBody = req.body.textBody;
        updatedText.textLength = req.body.textLength;
        updatedText.releaseDate = req.body.releaseDate;
        updatedText.author = req.body.author;
        updatedText.flavorProfile = req.body.flavorProfile;
        updatedText.texture = req.body.texture;

        await updatedText.save();
        res.json(updatedText);
    } catch (error) {
        next(error);
    }
});

module.exports = router;