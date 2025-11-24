const express = require("express");
const router = express.Router();

const Texture = require("../models/texture");

// Get all textures
router.get("/api/v1/textures", async function(req, res, next) {
    try {
        const textures = await Texture.find();
        return res.status(200).json({textures : textures});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Get specific texture by name
router.get("/api/v1/textures/:texture", async function(req, res, next) {
    const texture = req.params.texture;
    if (typeof texture != String) {
        // HTTP status code: 400 Malformed request syntax
        return res.status(400).json({error : "The texture must be a string!"});
    }
    
    try {
        var textureFound = await Texture.findOne({_texture : texture}).exec();
        if (!textureFound) {
            return res.status(404).json({error : "No texture found by that name!"});
        }

        return res.status(200).json({
            message : "Texture found successfully!",
            textureFound : textureFound
        });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Post new texture
router.post("/api/v1/textures", async function(req, res, next) {
    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to post a new texture

        const texture = req.body.texture;

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!texture) {
            return res.status(400).json({error : "Missing the texture name!"});
        }

        const newTexture = new Texture({ texture : texture }); 
        await newTexture.save();

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "Texture created successfully!",
            texture : newTexture
        });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Delete all textures
router.delete("/api/v1/textures", async function (req, res, next) {
    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to delete all textures

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Text.deleteMany();
        return res.status(200).json({message : "Collection deleted!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

// Delete specific texture by name
router.delete("/api/v1/textures/:texture", async function (req, res, next) {
    const texture = req.params.texture;
    if (typeof texture != String) {
        return res.status(400).json({error : "Texture must be a string!"});
    }

    try {
        const deletedTexture = await Texture.findOne({_texture : texture}).exec();

        // For future implementation: Add admin role
        // Only the admin is allowed to delete a texture

        if (!deletedTexture) {
            return res.status(404).json({error : "No texture found by that name!"});
        }

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Texture.deleteOne({_texture : texture}).exec();
        return res.status(200).json({message : "Texture deleted successfully!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

module.exports = router;
