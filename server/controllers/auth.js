var express = require('express');
var router = express.Router();

var User = require('../models/user');

// Endpoint for getting all users
router.get('/api/users', async function (req, res) {
    const user = await User.find();
    res.json({ "users" : user });
})

module.exports = router;
