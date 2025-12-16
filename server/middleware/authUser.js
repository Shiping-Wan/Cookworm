const User = require("../models/user");

// Require authentication from a user
const requireAuth = async (req, res, next) => {
    try {
        const userID = req.session.currentUser;
        if (!userID) {
            return res.status(401).json({error: "User is not logged in!"});
        }
        req.user = { _id: userID };
        next();
    } catch (err) {
        next(err);
    }
};

module.exports = {
    requireAuth
};
