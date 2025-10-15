const express = require('express');
const {
  addProduct,
  listProducts,
  deleteProduct
} = require('../controllers/productController');

const protect = require('../middleware/authMiddleware'); 

const router = express.Router();

// Add product (authenticated seller only)
router.post('/', protect('seller'), addProduct);

// List seller's products (authenticated seller only)
router.get('/', protect('seller'), listProducts);

// Delete a product by id (authenticated seller only)
router.delete('/:id', protect('seller'), deleteProduct);

module.exports = router;
