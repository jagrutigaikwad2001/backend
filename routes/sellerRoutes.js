const express = require('express');
const { login } = require('../controllers/sellerController');

const router = express.Router();

// Seller login (no auth)
router.post('/login', login);

module.exports = router;
