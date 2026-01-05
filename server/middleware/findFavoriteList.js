const Favorite = require("../models/favorite");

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

module.exports = { findFavoriteList }