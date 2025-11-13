var express = require("express");
var router = express.Router();

var Text = require("../models/text");

router.get("/api/texts", async function(req, res) {
    const Texts = await Text.find();
    res.status(200).json({"texts" : Texts});
});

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

module.exports = router;