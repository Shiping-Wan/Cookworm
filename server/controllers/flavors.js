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
    const flavor = req.params.flavor;
    if (typeof flavor !== "string") {
        // HTTP status code: 400 Malformed request syntax
        return res.status(400).json({error : "The flavor must be a string!"});
    }
    
    try {
        var flavorFound = await Flavor.findOne({_flavor : flavor}).exec();
        if (!flavorFound) {
            return res.status(404).json({error : "No flavor found by that name!"});
        }

        return res.status(200).json({
            message : "Flavor profile found successfully!",
            flavorFound : flavorFound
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

        const flavor = req.body.flavor;

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (!flavor) {
            return res.status(400).json({error : "Missing the flavor tag!"});
        }

        const newFlavor = new Flavor({ flavor : flavor }); 
        await newFlavor.save();

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "Flavor profile created successfully!",
            flavor : newFlavor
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
    const flavor = req.params.flavor;
    if (typeof flavor != String) {
        return res.status(400).json({error : "Flavor must be a string!"});
    }

    try {
        // For future implementation: Add admin role
        // Only the admin is allowed to delete a flavor profile

        const deletedFlavor = await Flavor.findOne({_flavor : flavor}).exec();

        if (!deletedFlavor) {
            return res.status(404).json({error : "No flavor profile found by that name!"});
        }
        
        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        await Flavor.deleteOne({_flavor : flavor}).exec();
        return res.status(200).json({message : "Flavor profile deleted successfully!"});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    } 
});

module.exports = router;
