const express = require('express');
const { login, createSeller, listSellers } = require('../controllers/adminController');
const protect = require('../middleware/authMiddleware'); 

const router = express.Router();


router.post('/login', login);

// Create seller (admin only)
router.post('/create-seller', protect('admin'), createSeller);

// List sellers with pagination (admin only)
router.get('/sellers', protect('admin'), listSellers);

module.exports = router;
