const express = require('express');
const router = express.Router();
const {authUser, RegisterAdmin} = require('../controller/AdminController');

// Admin login
router.post('/login', authUser);

// Admin registration
router.post('/register', RegisterAdmin);

module.exports = router;    