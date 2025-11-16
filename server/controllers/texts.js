var express = require("express");
var router = express.Router();

var Text = require("../models/text");

// Get all texts
router.get("/api/v1/texts", async function(req, res, next) {
    try {
        const texts = await Text.find();
        res.status(200).json({"texts" : texts});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);

    }
});

// Get specific text by ID
router.get("/api/v1/texts/:textId", async function(req, res) {
    const textId = req.params.textId;
    if (isNaN(textId)) {
        // HTTP status code: 400 Malformed request syntax
        return res.status(400).json({error : "ID must be a number!"})
    }
    
    try {
        var text = await Text.findOne({_textId : textId}).exec();
        if (!text) {
            return res.status(404).json({error : "No literature found with that ID!"})
        }

        return res.json({message : "Literature found successfully!", "text" : text});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
})

// Post new text
router.post("/api/v1/texts", async function(req, res, next) {
    try {
        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const author = req.body.author;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!textTitle) {
            return res.status(400).json({error : "Missing the title of the text!"});
        }
    
        if (!textBody) {
            return res.status(400).json({error : "Missing the content of the text!"});
        }

        if (!author) {
            return res.status(400).json({error : "Missing the author of the text!"});
        }

        if (!flavorProfiles) {
            return res.status(400).json({error : "Missing the flavor tags of the text!"});
        }

        if (!textures) {
            return res.status(400).json({error : "Missing the texture tags of the text!"});
        }

        const wordCount = req.body.textBody.split(" ").length;

        const newText = new Text({
            "textTitle" : textTitle,
            "textBody" : textBody,
            "textLength" : wordCount,
            "releaseDate" : req.body.releaseDate,
            "author" : author,
            "flavorProfiles" : flavorProfiles,
            "textures" : textures
        }); 
        await newText.save()

        // HTTP status code: 201 Created
        res.status(201).json({message : "Literature created successfully!", "text" : newText});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Put text by ID (replace everything)
router.put("/api/v1/texts/:textId", async function(req, res, next){
    const textId = req.params.textId;
    if (isNaN(textId)) {
        return res.status(400).json({error : "ID must be a number!"})
    }
    
    try {
        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const author = req.body.author;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!textTitle) {
            // HTTP status code: 400 Malformed request syntax
            return res.status(400).json({error : "Missing the title of the text!"});
        }
    
        if (!textBody) {
            return res.status(400).json({error : "Missing the content of the text!"});
        }

        if (!author) {
            return res.status(400).json({error : "Missing the author of the text!"});
        }

        if (!flavorProfiles) {
            return res.status(400).json({error : "Missing the flavor tags of the text!"});
        }

        if (!textures) {
            return res.status(400).json({error : "Missing the texture tags of the text!"});
        }

        const updatedText = await Text.findOne({_textId : textId}).exec();
        if (!updatedText) {
            return res.status(404).json({error: "No literature found with that ID!"})
        }

        const wordCount = req.body.textBody.split(" ").length;

        updatedText.textTitle = textTitle;
        updatedText.textBody = textBody;
        updatedText.textLength = wordCount;
        updatedText.releaseDate = req.body.releaseDate;
        updatedText.author = author;
        updatedText.flavorProfiles = flavorProfiles;
        updatedText.textures = textures;

        await updatedText.save();
        res.status(200).json({message : "Literature updated successfully!", "text" : updatedText});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Patch text by ID (replace only selected parts)
router.patch("/api/v1/texts/:textId", async function(req, res, next){
    const textId = req.params.textId;
    
    try {
        const updatedText = await Text.findOne({_textId : textId}).exec();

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
    } catch (err) {
        next(err);
    }
});

// Delete all texts
router.delete("/api/v1/texts", async function (req, res, next) {
    try {
        await Text.deleteMany();
        res.status(200).json({"message" : "Collection deleted!"});
    } catch (err) {
        next(err);
    } 
});

// Delete specific text by ID
router.delete("/api/v1/texts/:textId", async function (req, res, next) {
    const textId = req.params.textId;

    try {
        const deletedText = await Text.deleteOne({_textId : textId}).exec();
        res.status(200).json(deletedText);
    } catch (err) {
        next(err);
    } 
});

module.exports = router;