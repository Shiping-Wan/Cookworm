const express = require("express");
const router = express.Router();

const Favorite = require("../models/favorite");
const Recipe = require("../models/recipe");
const Text = require("../models/text");


// Require authentication from a user - to be logged in and users can only edit their own lists
const requireAuth = async (req, res, next) => {
    try {
        const userID = req.session.currentUser;
        if (!userID) {
            return res.status(401).json({error: "User is not logged in!"});
        }
        req.user = {_id: userID};
        next();
    } catch (err) {
        next(err);
    }
};


// Find a favorite list by _listId
const findFavoriteList = async (req, res, next) => {
    try {
        const list = await Favorite.findOne({
            _listId: req.params.listID,
            user: req.user._id
        });
        if (!list) {
            return res.status(404).json({error: "Favorite list not found!"});
        }
        req.list = list;
        next();
    } catch (err) {
        next(err);
    }
};


// Create a new favorite list - initiate with empty array of items
router.post(
    "/api/v1/favorites",
    requireAuth,
    async (req, res, next) => {
        try {
            let listName = req.body.listName;

            if (listName) {
                listName = listName.trim()
            } else {
                return res.status(400).json({error: "List name is required!"});
            }

            const exists = await Favorite.findOne({
                listName: listName,
                user: req.user._id
            });

            if (exists) {
                return res.status(409).json({error: "List name already exists!"});
            }

            const newList = new Favorite({
                listName: listName,
                user: req.user._id,
                items: []
            });
            await newList.save()

            return res.status(201).json({
                message: "Favorite list created successfully!",
                list: newList
            });
        } catch (err) {
            next(err);
        }
    }
);


// Get all favorite lists for a single user
router.get(
    "/api/v1/favorites",
    requireAuth,
    async (req, res, next) => {
        try {
            const lists = await Favorite.find({user: req.user._id});
            return res.status(200).json({lists: lists});
        } catch (err) {
            next(err);
        }
    }
);


// Get a favorite list by ID
router.get(
    "/api/v1/favorites/:listID",
    requireAuth,
    findFavoriteList,
    async (req, res, next) => {
        try {
            return res.status(200).json({list: req.list});
        } catch (err) {
            next(err);
        }
    }
);


// Rename a favorite list by ID
router.patch(
    "/api/v1/favorites/:listID",
    requireAuth,
    findFavoriteList,
    async (req, res, next) => {
        try {
            let listName = req.body.listName;

            if (listName) {
                listName = listName.trim()
            } else {
                return res.status(400).json({error: "List name is required!"});
            }

            req.list.listName = listName || req.list.listName;
            await req.list.save();

            return res.status(200).json({
                message: "List name updated successfully!",
                list: req.list
            });
        } catch (err) {
            next(err);
        }
    }
);


// Add an item (either recipe or text) to a certain favorite list - relationship endpoint
router.post(
    "/api/v1/favorites/:listID/items",
    requireAuth,
    findFavoriteList,
    async (req, res, next) => {
        try {
            const contentType = req.body.contentType;
            const contentID = Number(req.body.contentID);

            if (Number.isNaN(contentID)) {
                return res.status(400).json({error: "Invalid contentID!"});
            }

            if (contentType !== "recipe" && contentType !== "text") {
                return res.status(400).json({error: "Invalid content type!"});
            }

            // Make sure the item the user wanted to add exists
            let exists;
            if (contentType === "recipe") {
                exists = await Recipe.findOne({_recipeId: contentID});
            } else if (contentType === "text") {
                exists = await Text.findOne({_textId: contentID});
            }

            if (!exists) {
                return res.status(404).json({error: "Item does not exist!"});
            }

            // Make sure the user does not save the same item twice in a list
            let alreadySaved = false;
            req.list.items.forEach(item => {
                if (item.contentType === contentType && item.contentID === contentID) {
                    alreadySaved = true;
                }
            });

            if (alreadySaved) {
                return res.status(409).json({error: "Item already saved!"});
            }

            req.list.items.push({contentType, contentID});
            await req.list.save();

            return res.status(201).json({
                message: "Item added successfully!",
                list: req.list
            });
        } catch (err) {
            next(err);
        }
    }
);


// Get all items from a favorite list - relationship endpoint
router.get(
    "/api/v1/favorites/:listID/items",
    requireAuth,
    findFavoriteList,
    async (req, res) => {
        return res.status(200).json({items: req.list.items});
    }
);


// Get a specific item from a favorite list - relationship endpoint
router.get(
    "/api/v1/favorites/:listID/items/:itemID",
    requireAuth,
    findFavoriteList,
    async (req, res) => {
        const itemID = Number(req.params.itemID);

        // Go through each item to find the match of itemID
        const item = req.list.items.find(
            item => item.contentID === itemID
        );

        if (!item) {
            return res.status(404).json({error: "Item not found!"});
        }

        return res.status(200).json({item: item});
    }
);


// Remove an item from a favorite list - relationship endpoint
router.delete(
    "/api/v1/favorites/:listID/items/:itemID",
    requireAuth,
    findFavoriteList,
    async (req, res, next) => {
        try {
            const itemID = Number(req.params.itemID);
            const originalLength = req.list.items.length;

            // Filter through all items in req.list.items and,
            // create a new array that keeps all items where `item.contentID !== itemID`
            req.list.items = req.list.items.filter(
                item => item.contentID !== itemID
            );

            // If the array before and after filtering are the same length, that means no item has the itemID we are searching for.
            if (req.list.items.length === originalLength) {
                return res.status(404).json({error: "Item not found!"});
            }
            await req.list.save();

            return res.status(200).json({
                message: "Item removed successfully!",
                list: req.list
            });
        } catch (err) {
            next(err);
        }
    }
);


// Delete an entire favorite list
router.delete(
    "/api/v1/favorites/:listID",
    requireAuth,
    findFavoriteList,
    async (req, res, next) => {
        try {
            await req.list.deleteOne();
            return res.status(200).json({message: "Favorite list deleted!"});
        } catch (err) {
            next(err);
        }
    }
);


module.exports = router;
