const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Admin login
router.post('/login', adminController.login);

// Verify admin token
router.get('/verify', adminController.verify);

module.exports = router;
