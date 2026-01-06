const express = require('express');
const router = express.Router();
const bcrypt = require("bcrypt");

const User = require("../models/user");

const {
    requireAuth
} = require("../middleware/requireAuth");

const SALT_ROUNDS = 10;
const MAX_LENGTH = 20;
const MIN_LENGTH = 8;

// Endpoint for authentication check
router.get("/api/v1/auth", async function(req, res, next) {
    try {
        const userID = req.session.currentUser;
        if (!userID) {
            return res.status(401).json({ error: "Please log in first!" });
        }
        return res.status(200).json({ userID : userID });
    } catch (err) {
        next(err);
    }
});

// Endpoint for getting all users
router.get("/api/v1/users", async function (req, res, next) {
    try {
        const users = await User.find();
        return res.status(200).json({users : users});
    } catch (err) {
        // This function sends the error over to the error handler middleware in app.js,
        // which makes sure the server doesn't crash and the appropriate status code (default is 500 for a server error) and error message is posted.
        next(err);
    }
});

// Endpoint for creating a new user account
router.post("/api/v1/users", async function(req, res, next) {
    try {
        const email = req.body.email.toLowerCase().trim();
        const password = req.body.password;
        const username = req.body.username;
        const regex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/; // To check if email is valid

        if (!email) {
            // HTTP status code: 400 Malformed request syntax
            return res.status(400).json({error : "Missing email!"});
        }

        if (!password) {
            return res.status(400).json({error : "Missing password!"});
        }

        if (!username) {
            return res.status(400).json({error : "Missing username!"});
        }

        if (!regex.test(email)) {
            return res.status(400).json({error : "Invalid email!"});
        }

        if (password.length < MIN_LENGTH) {
            return res.status(400).json({error : "Password must be at least 8 characters long!"});
        }

        if (username.length > MAX_LENGTH) {
            return res.status(400).json({error : "Username cannot be longer than 20 characters!"});
        }

        const existing = await User.findOne({ email : email }).exec();

        if (existing) {
            // HTTP status code: 409 Conflict
            return res.status(409).json({error : "User already exists!"});
        }

        // Salt is a random string
        // Attach salt to the password make the hashed result no longer predictable
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const newUser = new User({
            email : email,
            password : hashedPassword,
            username : username
        });
        await newUser.save();

        // HTTP status code: 201 Created
        return res.status(201).json({
            message : "User account registered!",
            username : newUser.username
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for delete all users
router.delete("/api/v1/users", async function(req, res, next) {
    try {
        // For the future: Add admin access to this endpoint,
        // since it does not make sense for a user to have the absolute power to delete all users' accounts
        await User.deleteMany({}).exec();
        // Removing all sessions
        req.sessionStore.clear(function(err){
            if (err) {
                return res.status(500).json({error : "All sessions could not be deleted!"});
            }
        });

        return res.status(200).json({message: "All users deleted!"});
    } catch (err) {
        next(err);
    }
});

// Endpoint for logging into an existing user account
router.post("/api/v1/users/login", async function(req, res, next) {
    try {
        const email = req.body.email.toLowerCase().trim();
        const password = req.body.password;

        if (!email) {
            return res.status(400).json({error : "Missing email!"});
        }

        if (!password) {
            return res.status(400).json({error : "Missing password!"});
        }

        const user = await User.findOne({ email : email }).exec();
        if (!user) {
            return res.status(404).json({error : "User does not exist!"});
        }

        // Compare the current request's password with the hashed password stored in the DB
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            // HTTP status code: 401 Unauthorized
            return res.status(401).json({error : "Invalid credentials!"});
        }

        // Updating session of user to register/save the now logged in state
        req.session.currentUser = user._id;

        return res.status(200).json({
            message : "Successfully logged in!",
            user : user._id
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for authentication check
router.get("/api/v1/auth", async function(req, res, next) {
    try {
        const userID = req.session.currentUser;
        if (!userID) {
            return res.status(200).json({ loggedIn : false });
        }
        const user = await User.findOne({ _id : userID }).exec();

        return res.status(200).json({
            loggedIn : true,
            userID: user._id,
            role : user.admin
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for logging out a user
router.post("/api/v1/users/logout", requireAuth, async function(req, res, next) {
    try {
        req.session.destroy(error => {
            if(error) {
                return res.status(500).json({message: "Logout failed!"});
            }
            return res.status(200).json({message: "Logged out successfully!"});
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for getting a user by ID
router.get("/api/v1/users/:_id", async function(req, res, next) {
    try {
        const userID = req.params._id.trim();

        const user = await User.findOne({ _id : userID }).exec();
        if (!user) {
            return res.status(404).json({error : "User not found!"});
        }

        return res.status(200).json({
            message : "User found with the provided ID!",
            email : user.email,
            username : user.username
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for updating a user's info by ID (update all mutable information)
router.put("/api/v1/users/:_id", async function(req, res, next) {
    try {
        const userID = req.params._id.trim();
        const password = req.body.password;
        const username = req.body.username;

        const updatedUser = await User.findOne({ _id : userID }).exec();
        const currentUser = req.session.currentUser;

        if (!updatedUser) {
            return res.status(404).json({error : "User not found!"});
        }

        if (!currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (currentUser !== userID) {
            // HTTP status code: 403 Forbidden
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!password || !username) {
            return res.status(400).json({error : "Missing password or username!"});
        }

        if (password.length < MIN_LENGTH) {
            return res.status(400).json({error : "Password must be at least 8 characters long!"});
        }

        if (username.length > MAX_LENGTH) {
            return res.status(400).json({error : "Username cannot be longer than 20 characters!"});
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        updatedUser.password = hashedPassword;
        updatedUser.username = username;

        await updatedUser.save();

        return res.status(200).json({
            message : "User information updated successfully!",
            user : updatedUser._id
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for updating partial user's info by ID (PATCH - when user chooses to only update one of password/username)
router.patch("/api/v1/users/:_id", async function(req, res, next) {
    try {
        const userID = req.params._id.trim();
        const password = req.body.password;
        const username = req.body.username;

        const updatedUser = await User.findOne({ _id : userID }).exec();

        if (!updatedUser) {
            return res.status(404).json({error : "User not found!"});
        }

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (req.session.currentUser !== userID) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!password && !username) {
            return res.status(400).json({error : "Missing either password or username!"});
        }

        if (password) {
            if (password.length < MIN_LENGTH) {
                return res.status(400).json({error : "Password must be at least 8 characters long!"});
            }
            const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
            updatedUser.password = hashedPassword;
        }
        if (username) {
            if (username.length > MAX_LENGTH) {
                return res.status(400).json({error : "Username cannot be longer than 20 characters!"});
            }
            updatedUser.username = username;
        }
        await updatedUser.save();

        return res.status(200).json({
            message : "User information updated successfully!",
            user : updatedUser._id
        });
    } catch (err) {
        next(err);
    }
});

// Endpoint for deleting a user by ID
router.delete("/api/v1/users/:_id", async function(req, res, next) {
    try {
        const userID = req.params._id.trim();
        const user = await User.findOne({ _id : userID }).exec();

        if (!user) {
            return res.status(404).json({error : "User not found!"});
        }

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (req.session.currentUser !== userID) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        await User.deleteOne({ _id : userID }).exec();
        // Deletes the user's current session
        req.session.destroy( function(err) {
            if (err) {
                return res.status(500).json({error : "Session could not be destroyed!"});
            }
        });

        return res.status(200).json({message : "User deleted!"});
    } catch (err) {
        next(err);
    }
});

// Endpoint for checking if the user is logged in
router.get("/api/v1/auth", async function(req, res, next) {
    try {
        if (req.session.currentUser) {
            return res.status(200).json({loggedIn : true});
        } else {
            return res.status(200).json({loggedIn : false});
        }
    } catch (err) {
        next(err);
    }
});

module.exports = router;
