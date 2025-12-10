const express = require("express");
const router = express.Router();

const Texture = require("../models/texture");

// Get all textures
router.get("/api/v1/textures", async function(req, res, next) {
    try {
        const textures = await Texture.find();
        return res.status(200).json({textures : textures});
    } catch (err) {
        next(err);
    }
});

// Get specific texture by ID
router.get("/api/v1/textures/:_id", async function(req, res, next) {
    try {
        const textureID = req.params._id.trim();
        const textureFound = await Texture.findOne({ _id : textureID }).exec();

        if (!textureFound) {
            return res.status(404).json({error : "No texture found with this ID!"});
        }

        return res.status(200).json({
            message : "Texture found successfully!",
            texture : textureFound
        });
    } catch (err) {
        next(err);
    }
});

// Post new texture
router.post("/api/v1/textures", async function(req, res, next) {
    try {
        let texture = req.body.texture;

        if (texture) {
            texture = texture.toLowerCase().trim();
        }

        const existingTexture = await Texture.findOne({ texture : texture }).exec();

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!texture) {
            return res.status(400).json({error : "Missing the texture name!"});
        }
        
        if (existingTexture) {
            return res.status(409).json({error : "Texture already exists!"});
        }

        const newTexture = new Texture({ texture : texture }); 
        await newTexture.save();

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "Texture created successfully!",
            texture : newTexture
        });
    } catch (err) {
        next(err);
    }
});

// Delete all textures
router.delete("/api/v1/textures", async function (req, res, next) {
    try {
        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Texture.deleteMany();
        return res.status(200).json({message : "Collection of all texture tags deleted!"});
    } catch (err) {
        next(err);
    } 
});

// Delete specific texture by ID
router.delete("/api/v1/textures/:_id", async function (req, res, next) {
    try {
        const textureID = req.params._id.trim();
        const deletedTexture = await Texture.findOne({ _id : textureID }).exec();

        if (!deletedTexture) {
            return res.status(404).json({error : "No texture found with this ID!"});
        }

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Texture.deleteOne({ _id : textureID }).exec();
        return res.status(200).json({message : "Texture deleted successfully!"});
    } catch (err) {
        next(err);
    } 
});

module.exports = router;
