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
        return res.status(200).json({ 'users': users });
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

        const existing = await User.findOne({ email }).exec();
        if (existing) {
            // HTTP status code: 409 Conflict
            return res.status(409).json({ error : `User account ${email} already exists` });
        }

        // Salt is a random string
        // Attach salt to the password make the hashed result no longer predictable
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const newUser = new User({
            email: email,
            password: hashedPassword,
            username: username });
        await newUser.save();

        // HTTP status code: 201 Created
        res.status(201).json({ message : `User account ${email} registered` });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for logging into an existing user account
router.post('/api/v1/users/login', async function(req, res, next) {
    try {
        let email = req.body.email.toLowerCase().trim();
        let password = req.body.password;

        if (email === null || password === null) {
            return res.status(400).json({ 'message' : 'Missing email or password' });
        }

        let user = await User.findOne({ email }).exec();
        if (user === null) {
            return res.status(404).json({ 'message' : 'User does not exist' });
        }

        // Compare the current request's password with the hashed password stored in the DB.
        let match = await bcrypt.compare(password, user.password);
        if (!match) {
            // HTTP status code: 401 Unauthorized
            return res.status(401).json({ 'message' : 'Invalid credentials' });
        }

        return res.status(200).json({ 'message' : 'Successfully logged in' });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for getting a user by ID (unique email)
router.get('/api/v1/users/:email', async function(req, res, next) {
    try {
        let email = req.body.email.toLowerCase().trim();

        let user = await User.findOne({ email }).exec();
        if (user === null) {
            return res.status(404).json({ 'message' : 'User not found' });
        }

        return res.status(200).json({
            'message' : 'User found with this email',
            'email' : user.email,
            'username': user.username});
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});

// Endpoint for updating a user's info by ID (update all mutable information)
router.put('/api/v1/users/:email', async function(req, res, next) {
    try {
        let email = req.body.email.toLowerCase().trim();
        let username = req.body.username;
        let password = req.body.password;

        let updatedUser = await User.findOne({ email }).exec();
        if (updatedUser === null) {
            return res.status(404).json({ 'message' : 'User not found' });
        }

        if (username.length > MAX_LENGTH) {
            return res.status(400).json({ 'message' : 'Username cannot be longer than 20 characters' });
        }

        if (password.length < MIN_LENGTH) {
            return res.status(400).json({ 'message' : 'Password must be at least 8 characters' });
        }

        let hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        updatedUser.username = username;
        updatedUser.password = hashedPassword;
        await updatedUser.save();

        return res.status(200).json({ 'message' : 'User information updated successfully' });
    } catch (err) {
        console.log(err.message);
        console.log(err.stack);
        next(err);
    }
});


module.exports = router;
