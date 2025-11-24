require('dotenv').config();
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

const User = require('../models/user');

const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;
const MAX_LENGTH = Number(process.env.MAX_LENGTH) || 20;
const MIN_LENGTH = Number(process.env.MIN_LENGTH) || 8;

// Endpoint for getting all users
router.get('/api/v1/users', async function (req, res, next) {
    try {
        const users = await User.find();
        return res.status(200).json({ users : users });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for creating a new user account
router.post('/api/v1/users', async function(req, res, next) {
    try {
        const email = req.body.email.toLowerCase().trim();
        const password = req.body.password;
        const username = req.body.username;

        if (!email || !password) {
            // HTTP status code: 400 Malformed request syntax
            return res.status(400).json({ error : 'Missing email or password' });
        }

        if (password.length < MIN_LENGTH) {
            return res.status(400).json({ error : 'Password must be at least 8 characters long' });
        }

        if (username.length > MAX_LENGTH) {
            return res.status(400).json({ error : 'Username cannot be longer than 20 characters' });
        }

        const existing = await User.findOne({ email : email }).exec();

        if (existing) {
            // HTTP status code: 409 Conflict
            return res.status(409).json({ error : 'User already exists' });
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
            email : email
        });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for delete all users
router.delete('/api/v1/users', async function(req, res, next) {
    try {
        // For the future: Add admin access to this endpoint, because it will not make sense for a user to have the
        // absolute power to delete all users' accounts

        // For future: Delete all sessions of the user accounts (that are currently active) this will delete

        await User.deleteMany({}).exec();
        return res.status(200).json({ message: 'All users deleted' });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for logging into an existing user account
router.post('/api/v1/users/login', async function(req, res, next) {
    try {
        const email = req.body.email.toLowerCase().trim();
        const password = req.body.password;

        if (!email || !password) {
            return res.status(400).json({ error : 'Missing email or password' });
        }

        const user = await User.findOne({ email : email }).exec();
        if (!user) {
            return res.status(404).json({ error : 'User does not exist' });
        }

        // Compare the current request's password with the hashed password stored in the DB
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            // HTTP status code: 401 Unauthorized
            return res.status(401).json({ error : 'Invalid credentials' });
        }

        // Updating session of user to register/save the now logged in state
        req.session.currentUser = email;

        return res.status(200).json({
            message : 'Successfully logged in',
            email : email
        });

    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for getting a user by ID (unique email)
router.get('/api/v1/users/:email', async function(req, res, next) {
    try {
        const email = req.params.email.toLowerCase().trim();

        const user = await User.findOne({ email : email }).exec();
        if (!user) {
            return res.status(404).json({ error : 'User not found' });
        }

        return res.status(200).json({ message : 'User found with the provided email'});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for updating a user's info by ID (update all mutable information)
router.put('/api/v1/users/:email', async function(req, res, next) {
    try {
        const email = req.params.email.toLowerCase().trim();
        const password = req.body.password;
        const username = req.body.username;

        const updatedUser = await User.findOne({ email : email }).exec();
        const currentUser = req.session.currentUser;

        if (!updatedUser) {
            return res.status(404).json({ error : 'User not found' });
        }

        if (!currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (String(currentUser.toLowerCase().trim()) !== email) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!password || !username) {
            return res.status(400).json({ error : 'Missing password or username' });
        }

        if (password.length < MIN_LENGTH) {
            return res.status(400).json({ error : 'Password must be at least 8 characters long' });
        }

        if (username.length > MAX_LENGTH) {
            return res.status(400).json({ error : 'Username cannot be longer than 20 characters' });
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        updatedUser.email = currentUser;
        updatedUser.password = hashedPassword;
        updatedUser.username = username;

        await updatedUser.save();

        return res.status(200).json({
            message : 'User information updated successfully',
            author : updatedUser.email
        });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for updating partial user's info by ID (PATCH - when user chooses to only update one of password/username)
router.patch('/api/v1/users/:email', async function(req, res, next) {
    try {
        const email = req.params.email.toLowerCase().trim();
        const password = req.body.password;
        const username = req.body.username;

        const updatedUser = await User.findOne({ email : email }).exec();

        if (!updatedUser) {
            return res.status(404).json({ error : 'User not found' });
        }

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (req.session.currentUser !== email) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!password && !username) {
            return res.status(400).json({ error : 'Missing either password or username' });
        }

        if (password) {
            if (password.length < MIN_LENGTH) {
                return res.status(400).json({ error : 'Password must be at least 8 characters long' });
            }
            const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
            updatedUser.password = hashedPassword;
        }
        if (username) {
            if (username.length > MAX_LENGTH) {
                return res.status(400).json({ error : 'Username cannot be longer than 20 characters' });
            }
            updatedUser.username = username;
        }

        await updatedUser.save();

        return res.status(200).json({ message : 'User information updated successfully' });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for deleting a user by ID
router.delete('/api/v1/users/:email', async function(req, res, next) {
    try {
        const email = req.params.email.toLowerCase().trim();
        const password = req.body.password;

        const user = await User.findOne({ email : email }).exec();

        if (!user) {
            return res.status(404).json({ error : 'User not found' });
        }

        if (!req.session.currentUser) {
            return res.status(401).json({error : "User is not logged in!"});
        }

        if (req.session.currentUser !== email) {
            return res.status(403).json({error: "Incorrect user!"});
        }

        if (!email || !password) {
            return res.status(400).json({ error : 'Missing email or password' });
        }

        // Make sure only the actual owner of this account can delete the account
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ error : 'Invalid credentials' });
        }

        await User.deleteOne({email}).exec();
        // Deletes the user's current session
        req.session.destroy( function(err) {
            if (err) {
                return res.status(500).json({error : "Session could not be destroyed!"});
            };
            res.clearCookie(req.sessionID);
    });

        return res.status(200).json({ message : 'User deleted' });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

module.exports = router;
