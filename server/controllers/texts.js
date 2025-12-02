const express = require("express");
const router = express.Router();

const Text = require("../models/text");

// Get all texts (with filtering and pagination)
router.get("/api/v1/texts", async function(req, res, next) {
    try {
        // Query parameters are the key-value pairs that comes after the "?" symbol in the URL,
        // and they are separated by the "&" symbol.
        const searchPrompt = req.query.search || "";

        // Pagination: parse the page number from the query. If not specified, then default to page 1.
        const page = parseInt(req.query.page) || 1;

        // Each page can display max 5 contents.
        const LIMIT =  5;

        // Return corresponding results depending on which page the user is currently on,
        // if the user is on page 3, then skip the contents for the first two pages.
        const SKIP = (page - 1) * LIMIT;

        let searchQuery = {};
        if (searchPrompt) {
            // Use regex to find all the text titles that CONTAINS the search prompt
            // $options: "i" means the search should be case-insensitive
            searchQuery = { textTitle: { $regex: searchPrompt, $options: "i" } };
        }

        // Get total count of contents
        const totalCount = await Text.countDocuments(searchQuery);

        // Get paginated results based on limit and skipped contents
        const searchResults = await Text.find(searchQuery)
            .skip(SKIP)
            .limit(LIMIT);

        return res.status(200).json({
            page: page,
            limit: LIMIT,
            totalPages: Math.ceil(totalCount / LIMIT), // Calculate the total page number
            totalCount: totalCount,
            texts: searchResults
        });

    } catch (err) {
        // This function sends the error over to the error handler middleware in app.js,
        // which makes sure the server doesn't crash and the appropriate status code (default is 500 for a server error) and error message is posted.
        next(err);
    }
});

// Get specific text by ID
router.get("/api/v1/texts/:textId", async function(req, res, next) {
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

        return res.status(200).json({message : "Literature found successfully!", text : text});
    } catch (err) {
        next(err);
    }
});

// Post new text
router.post("/api/v1/texts", async function(req, res, next) {
    try {
        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures;
        const author = req.session.currentUser;

        if (!author) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!textTitle) {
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

        const wordCount = textBody.split(" ").length;

        const newText = new Text({
            textTitle : textTitle,
            textBody : textBody,
            textLength : wordCount,
            releaseDate : req.body.releaseDate,
            author : author,
            flavorProfiles : flavorProfiles,
            textures : textures
        }); 
        await newText.save()

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "Literature created successfully!",
            text : newText
        });
    } catch (err) {
        next(err);
    }
});

// Put text by ID (replace everything)
router.put("/api/v1/texts/:textId", async function(req, res, next){
    try {
        const textId = req.params.textId;
        if (isNaN(textId)) {
            return res.status(400).json({error : "ID must be a number!"});
        }

        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures;
        const currentUser = req.session.currentUser;

        const updatedText = await Text.findOne({_textId : textId}).exec();

        if (!updatedText) {
            return res.status(404).json({error : "No literature found with that ID!"});
        }

        if (!currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (String(currentUser.toLowerCase().trim()) !== updatedText.author) {
            return res.status(403).json({error: "Incorrect user!"});
        }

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

        const wordCount = textBody.split(" ").length;

        updatedText.textTitle = textTitle;
        updatedText.textBody = textBody;
        updatedText.textLength = wordCount;
        updatedText.releaseDate = req.body.releaseDate;
        updatedText.author = currentUser;
        updatedText.flavorProfiles = flavorProfiles;
        updatedText.textures = textures;

        await updatedText.save();
        return res.status(200).json({
            message : "Literature updated successfully!",
            text : updatedText
        });
    } catch (err) {
        next(err);
    }
});

// Patch text by ID (replace only selected parts)
router.patch("/api/v1/texts/:textId", async function(req, res, next){
    try {
        const textId = req.params.textId;
        if (isNaN(textId)) {
            return res.status(400).json({error : "ID must be a number!"});
        }

        const textTitle = req.body.textTitle;
        const textBody = req.body.textBody;
        const releaseDate = req.body.releaseDate;
        const flavorProfiles = req.body.flavorProfiles;
        const textures =  req.body.textures;
        const currentUser = req.session.currentUser;

        const updatedText = await Text.findOne({_textId : textId}).exec();

        if (!updatedText) {
            return res.status(404).json({error : "No literature found with that ID!"});
        }

        if (!currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (String(currentUser.toLowerCase().trim()) !== updatedText.author) {
            return res.status(403).json({error: "Incorrect user!"});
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
        updatedText.author = currentUser;
        updatedText.flavorProfiles = (flavorProfiles || updatedText.flavorProfiles);
        updatedText.textures = (textures || updatedText.textures);

        await updatedText.save();
        return res.status(200).json({
            message : "Literature updated successfully!",
            text : updatedText
        });
    } catch (err) {
        next(err);
    }
});

// Delete all texts
router.delete("/api/v1/texts", async function (req, res, next) {
    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to delete all texts
        await Text.deleteMany();
        return res.status(200).json({message : "Collection of all texts deleted!"});
    } catch (err) {
        next(err);
    } 
});

// Delete specific text by ID
router.delete("/api/v1/texts/:textId", async function (req, res, next) {
    try {
        const textId = req.params.textId;
        if (isNaN(textId)) {
            return res.status(400).json({error : "ID must be a number!"});
        }

        const deletedText = await Text.findOne({_textId : textId}).exec();
        const currentUser = req.session.currentUser;

        if (!deletedText) {
            return res.status(404).json({error : "No literature found with that ID!"});
        }

        if (!currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (String(currentUser.toLowerCase().trim()) !== deletedText.author) {
            return res.status(403).json({error : "Incorrect user!"});
        }

        await Text.deleteOne({_textId : textId}).exec();
        return res.status(200).json({message : "Literature deleted successfully!"});
    } catch (err) {
        next(err);
    } 
});

module.exports = router;
