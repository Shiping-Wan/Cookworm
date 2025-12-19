const Favorite = require("../models/favorite");


// Require authentication from a user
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
            _listId: Number(req.params.listID),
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


// Make sure content type and content ID are in correct format
const validateFavoriteItem = (req, res, next) => {
    try {
        const contentType = req.body.contentType || req.params.contentType;
        const contentID = Number(req.body.contentID || req.params.contentID);

        if (contentType !== "recipe" && contentType !== "text") {
            return res.status(400).json({error: "Invalid content type!"});
        }

        if (Number.isNaN(contentID)) {
            return res.status(400).json({error: "Invalid contentID!"});
        }

        req.item = {
            contentType,
            contentID
        };
        next();
    } catch (err) {
        next(err);
    }
};


module.exports = {
    requireAuth,
    findFavoriteList,
    validateFavoriteItem
};
