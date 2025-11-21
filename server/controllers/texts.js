const express = require("express");
const router = express.Router();

const Text = require("../models/text");
const Flavor = require("../models/flavor");
const Texture = require("../models/flavor");

// Get all texts
router.get("/api/v1/texts", async function(req, res, next) {
    try {
        const texts = await Text.find();
        return res.status(200).json({texts : texts});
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
        return res.status(400).json({error : "ID must be a number!"});
    }
    
    try {
        var text = await Text.findOne({_textId : textId}).exec();
        if (!text) {
            return res.status(404).json({error : "No literature found with that ID!"});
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
        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const flavorProfile = req.body.flavorProfile;
        const texture =  req.body.texture; 

        if (!textTitle) {
            return res.status(400).json({error : "Missing the title of the text!"});
        }
    
        if (!textBody) {
            return res.status(400).json({error : "Missing the content of the text!"});
        }

        if (!flavorProfile) {
            return res.status(400).json({error : "Missing the flavor tags of the text!"});
        }

        if (!texture) {
            return res.status(400).json({error : "Missing the texture tags of the text!"});
        }

        // Checking if the entered tags exist
        var validFlavor = await Flavor.find({_flavor : flavorProfile}).exec();
        var validTexture = await Texture.find({_texture : texture}).exec();

        if (!validFlavor) {
            return res.status(404).json({error : "No flavor profile found by that name!"});
        }

        if (!validTexture) {
            return res.status(404).json({error : "No texture found by that name!"});
        }

        const wordCount = textBody.split(" ").length;
        const author = req.session.currentUser;

        const newText = new Text({
            "textTitle" : textTitle,
            "textBody" : textBody,
            "textLength" : wordCount,
            "releaseDate" : req.body.releaseDate,
            "author" : author,
            "flavorProfile" : flavorProfile,
            "texture" : texture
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
        return res.status(400).json({error : "ID must be a number!"});
    }
    
    try {
        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const flavorProfile = req.body.flavorProfile;
        const texture =  req.body.texture; 

        const updatedText = await Text.findOne({_textId : textId}).exec();

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!updatedText) {
            return res.status(404).json({error: "No literature found with that ID!"});
        }

        if (req.session.currentUser !== updatedText.author) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!textTitle) {
            // HTTP status code: 400 Malformed request syntax
            return res.status(400).json({error : "Missing the title of the text!"});
        }
    
        if (!textBody) {
            return res.status(400).json({error : "Missing the content of the text!"});
        }

        if (!flavorProfile) {
            return res.status(400).json({error : "Missing the flavor tags of the text!"});
        }

        if (!texture) {
            return res.status(400).json({error : "Missing the texture tags of the text!"});
        }

        // Checking if the entered tags exist
        var validFlavor = await Flavor.find({_flavor : flavorProfile}).exec();
        var validTexture = await Texture.find({_texture : texture}).exec();

        if (!validFlavor) {
            return res.status(404).json({error : "No flavor profile found by that name!"});
        }

        if (!validTexture) {
            return res.status(404).json({error : "No texture found by that name!"});
        }

        const wordCount = textBody.split(" ").length;

        updatedText.textTitle = textTitle;
        updatedText.textBody = textBody;
        updatedText.textLength = wordCount;
        updatedText.releaseDate = req.body.releaseDate;
        updatedText.flavorProfile = flavorProfile;
        updatedText.texture = texture;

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
        return res.status(400).json({error : "ID must be a number!"});
    }
    
    try {
        const updatedText = await Text.findOne({_textId : textId}).exec();
        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const releaseDate = req.body.releaseDate;
        const flavorProfile = req.body.flavorProfile;
        const texture =  req.body.texture; 

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!updatedText) {
            return res.status(404).json({error: "No literature found with that ID!"});
        }

        if (req.session.currentUser !== updatedText.author) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!textTitle && !textBody && !releaseDate && !flavorProfile && !texture) {
            return res.status(400).json({error : "No data provided!"});
        }

        if (!textBody) {
            var wordCount = updatedText.textLength;
        } else {
            var wordCount = textBody.split(" ").length;
        }

        // Checking if the entered tags exist
        var validFlavor = await Flavor.find({_flavor : flavorProfile}).exec();
        var validTexture = await Texture.find({_texture : texture}).exec();

        if (!validFlavor) {
            return res.status(404).json({error : "No flavor profile found by that name!"});
        }

        if (!validTexture) {
            return res.status(404).json({error : "No texture found by that name!"});
        }

        updatedText.textTitle = (textTitle|| updatedText.textTitle);
        updatedText.textBody = (textBody || updatedText.textBody);
        updatedText.textLength = wordCount;
        updatedText.releaseDate = (releaseDate || updatedText.releaseDate);
        updatedText.flavorProfile = (flavorProfile || updatedText.flavorProfile);
        updatedText.texture = (texture || updatedText.texture);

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
        return res.status(400).json({error : "ID must be a number!"});
    }

    try {
        const deletedText = await Text.findOne({_textId : textId}).exec();

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!deletedText) {
            return res.status(404).json({error: "No literature found with that ID!"});
        }

        if (req.session.currentUser !== deletedText.author) {
            return res.status(403).json({error: "Incorrect user!"});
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
