const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Seller = require("../models/sellerModel");
const Product = require("../models/productModel");

// Seller login
const sellerLogin = async ({ email, password }) => {
  try {
    if (!email || !password) {
      const err = new Error("Email and password are required");
      err.statusCode = 400;
      throw err;
    }

    const seller = await Seller.findOne({ email });
    if (!seller) {
      const err = new Error("Invalid credentials");
      err.statusCode = 401;
      throw err;
    }

    const isMatch = await bcrypt.compare(password, seller.password);
    if (!isMatch) {
      const err = new Error("Invalid credentials");
      err.statusCode = 401;
      throw err;
    }

    if (!process.env.JWT_SECRET) {
      const err = new Error("JWT_SECRET not set in .env");
      err.statusCode = 500;
      throw err;
    }

    const token = jwt.sign(
      { id: seller._id, role: seller.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return { token, role: seller.role };
  } catch (err) {
    throw err;
  }
};

// Add product (authenticated seller)
const addProduct = async (sellerId, data) => {
  try {
    if (!data.productName || !data.productDescription || !data.brands?.length) {
      const err = new Error("productName, productDescription, and brands are required");
      err.statusCode = 400;
      throw err;
    }

    const product = await Product.create({
      seller: sellerId,
      ...data,
    });

    return product;
  } catch (err) {
    throw err;
  }
};

// List seller products with pagination
const listProducts = async (sellerId, page = 1, limit = 10) => {
  try {
    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;

    const products = await Product.find({ seller: sellerId })
      .skip(skip)
      .limit(limit)
      .populate("seller", "name email");

    const total = await Product.countDocuments({ seller: sellerId });

    return { products, total, page, limit };
  } catch (err) {
    throw err;
  }
};

// Delete a product by seller
const deleteProduct = async (sellerId, productId) => {
  try {
    const product = await Product.findOne({ _id: productId, seller: sellerId });
    if (!product) {
      const err = new Error("Product not found or unauthorized");
      err.statusCode = 404;
      throw err;
    }

    await Product.deleteOne({ _id: productId });
    return { message: "Product deleted successfully" };
  } catch (err) {
    throw err;
  }
};

module.exports = {
  sellerLogin,
  addProduct,
  listProducts,
  deleteProduct,
};
