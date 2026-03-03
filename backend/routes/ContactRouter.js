const express = require('express');
const router = express.Router();
const {createContact} = require('../controller/ContactController');

router.post('/', createContact);

module.exports = router;