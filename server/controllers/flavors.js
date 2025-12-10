const express = require("express");
const router = express.Router();

const Flavor = require("../models/flavor");

// Get all flavors
router.get("/api/v1/flavors", async function(req, res, next) {
    try {
        const flavors = await Flavor.find();
        return res.status(200).json({flavors : flavors});
    } catch (err) {
        next(err);
    }
});

// Get specific flavor by ID
router.get("/api/v1/flavors/:_id", async function(req, res, next) {
    try {
        const flavorID = req.params._id.trim();
        const flavorFound = await Flavor.findOne({ _id : flavorID }).exec();

        if (!flavorFound) {
            return res.status(404).json({error : "No flavor profile found with this ID!"});
        }

        return res.status(200).json({
            message : "Flavor profile found successfully!",
            flavor : flavorFound
        });
    } catch (err) {
        next(err);
    }
});

// Post new flavor profile
router.post("/api/v1/flavors", async function(req, res, next) {
    try {
        let flavorRequest = req.body.flavor;

        if (flavorRequest) {
            flavorRequest = flavorRequest.toLowerCase().trim();
        }

        const existingFlavor = await Flavor.findOne({ flavor : flavorRequest }).exec();

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!flavorRequest) {
            return res.status(400).json({error : "Missing the flavor name!"});
        }

        if (existingFlavor) {
            return res.status(409).json({error : "Flavor profile already exists!"});
        }

        const newFlavor = new Flavor({ flavor : flavorRequest}); 
        await newFlavor.save();

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "Flavor profile created successfully!",
            flavor : newFlavor
        });
    } catch (err) {
        next(err);
    }
});

// Delete all flavors
router.delete("/api/v1/flavors", async function (req, res, next) {
    try {
        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Flavor.deleteMany();
        return res.status(200).json({message : "Collection of all flavor profiles deleted!"});
    } catch (err) {
        next(err);
    } 
});

// Delete specific flavor by ID
router.delete("/api/v1/flavors/:_id", async function (req, res, next) {
    try {
        const flavorID = req.params._id.trim();
        const deletedFlavor = await Flavor.findOne({ _id : flavorID }).exec();

        if (!deletedFlavor) {
            return res.status(404).json({error : "No flavor profile found with this ID!"});
        }
        
        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Flavor.deleteOne({ _id : flavorID }).exec();
        return res.status(200).json({message : "Flavor profile deleted successfully!"});
    } catch (err) {
        next(err);
    } 
});

module.exports = router;
