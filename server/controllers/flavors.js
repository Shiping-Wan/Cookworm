const express = require("express");
const router = express.Router();

const Flavor = require("../models/flavor");

// Get all flavors
router.get("/api/v1/flavors", async function(req, res, next) {
    try {
        const flavors = await Flavor.find();
        return res.status(200).json({flavors : flavors});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Get specific flavor by name
router.get("/api/v1/flavors/:flavor", async function(req, res, next) {  
    try {
        const flavor = req.params.flavor.toLowerCase().trim();
        var flavorFound = await Flavor.findOne({ flavor : flavor }).exec();

        if (!flavorFound) {
            return res.status(404).json({error : "No flavor profile found by that name!"});
        }

        return res.status(200).json({
            message : "Flavor profile found successfully!",
            flavor : flavorFound.flavor
        });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Post new flavor profile
router.post("/api/v1/flavors", async function(req, res, next) {
    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to post a new flavor profile

        let flavorRequest = req.body.flavor;

        if (flavorRequest) {
            flavorRequest = flavorRequest.toLowerCase().trim();
        }

        const existingFlavor = await Flavor.findOne({ flavor : flavorRequest }).exec();

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!flavorRequest) {
            return res.status(400).json({error : "Missing the flavor tag!"});
        }

        if (existingFlavor) {
            return res.status(409).json({error : "Flavor profile already exists!"});
        }

        const newFlavor = new Flavor({ flavor : flavorRequest}); 
        await newFlavor.save();

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "Flavor profile created successfully!",
            flavor : newFlavor.flavor
        });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Delete all flavors
router.delete("/api/v1/flavors", async function (req, res, next) {
    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to delete all flavor profiles

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Flavor.deleteMany();
        return res.status(200).json({message : "Collection deleted!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

// Delete specific flavor by name
router.delete("/api/v1/flavors/:flavor", async function (req, res, next) {
    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to delete a flavor profile

        const flavor = req.params.flavor.toLowerCase().trim();
        const deletedFlavor = await Flavor.findOne({ flavor : flavor }).exec();

        if (!deletedFlavor) {
            return res.status(404).json({error : "No flavor profile found by that name!"});
        }
        
        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Flavor.deleteOne({ flavor : flavor }).exec();
        return res.status(200).json({message : "Flavor profile deleted successfully!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

module.exports = router;
