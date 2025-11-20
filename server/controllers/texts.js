const express = require("express");
const router = express.Router();

const Text = require("../models/text");

// Get all texts
// If a search prompt is present (e.g. "/api/v1/texts?search=story"), then return all texts with "story" keyword
// in the title. If there is no search prompt, then return all documents.
router.get("/api/v1/texts", async function(req, res, next) {
    try {
        // Query parameters are key-value pairs that the part that comes after the "?" symbol in the URL,
        // and they are separated by the "&" symbol.
        const searchPrompt = req.query.search || "";

        if (searchPrompt) {
            // Use regex to find all the text titles that CONTAINS the search prompt
            // $options: "i" means the search should be case-insensitive
            const searchQuery = { textTitle: { $regex: searchPrompt, $options: "i" } };
            const searchResult = await Text.find(searchQuery);
            return res.status(200).json({texts : searchResult});
        } else {
            const texts = await Text.find();
            return res.status(200).json({texts : texts});
        }
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Get specific text by ID
router.get("/api/v1/texts/:textId", async function(req, res, next) {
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

        return res.status(200).json({message : "Literature found successfully!", text : text});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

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

        const wordCount = textBody.split(" ").length;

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
        return res.status(201).json({message : "Literature created successfully!", text : newText});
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
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!textTitle) {
            // HTTP status code: 400 Malformed request syntax
            return res.status(400).json({error : "Missing the title of the text!"});
        }
    
        if (!textBody) {
            return res.status(400).json({error : "Missing the content of the text!"});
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

        const wordCount = textBody.split(" ").length;

        updatedText.textTitle = textTitle;
        updatedText.textBody = textBody;
        updatedText.textLength = wordCount;
        updatedText.releaseDate = req.body.releaseDate;
        updatedText.flavorProfiles = flavorProfiles;
        updatedText.textures = textures;

        await updatedText.save();
        return res.status(200).json({message : "Literature updated successfully!", text : updatedText});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Patch text by ID (replace only selected parts)
router.patch("/api/v1/texts/:textId", async function(req, res, next){
    const textId = req.params.textId;
    if (isNaN(textId)) {
        return res.status(400).json({error : "ID must be a number!"})
    }
    
    try {
        const updatedText = await Text.findOne({_textId : textId}).exec();
        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const releaseDate = req.body.releaseDate;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures; 

        if (!updatedText) {
            return res.status(404).json({error: "No literature found with that ID!"})
        }

        if (!textTitle && !textBody && !releaseDate && !flavorProfiles && !textures) {
            return res.status(400).json({error : "No data provided!"});
        }

        if (!textBody) {
            var wordCount = updatedText.textLength;
        } else {
            var wordCount = textBody.split(" ").length;
        }

        updatedText.textTitle = (textTitle|| updatedText.textTitle);
        updatedText.textBody = (textBody || updatedText.textBody);
        updatedText.textLength = wordCount;
        updatedText.releaseDate = (releaseDate || updatedText.releaseDate);
        updatedText.flavorProfiles = (flavorProfiles || updatedText.flavorProfiles);
        updatedText.textures = (textures || updatedText.textures);

        await updatedText.save();
        return res.status(200).json({message : "Literature updated successfully!", text : updatedText});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Delete all texts
router.delete("/api/v1/texts", async function (req, res, next) {
    try {
        await Text.deleteMany();
        return res.status(200).json({message : "Collection deleted!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

// Delete specific text by ID
router.delete("/api/v1/texts/:textId", async function (req, res, next) {
    const textId = req.params.textId;
    if (isNaN(textId)) {
        return res.status(400).json({error : "ID must be a number!"})
    }

    try {
        const deletedText = await Text.findOne({_textId : textId}).exec();
        if (!deletedText) {
            return res.status(404).json({error: "No literature found with that ID!"})
        }

        await Text.deleteOne({_textId : textId}).exec();
        return res.status(200).json({message : "Literature deleted successfully!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

module.exports = router;