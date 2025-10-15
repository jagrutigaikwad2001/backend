const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/adminModel");
const Seller = require("../models/sellerModel");

// Admin Login
const adminLogin = async ({ email, password }) => {
  // Validation
  if (!email || !password) {
    const err = new Error("Email and password are required");
    err.statusCode = 400; // Bad Request
    throw err;
  }

  // Find admin
  const admin = await Admin.findOne({ email });
  if (!admin) {
    const err = new Error("Invalid credentials");
    err.statusCode = 401; // Unauthorized
    throw err;
  }

  // Compare password
  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    const err = new Error("Invalid credentials");
    err.statusCode = 401; // Unauthorized
    throw err;
  }

  // Ensure JWT secret is set
  if (!process.env.JWT_SECRET) {
    const err = new Error("JWT_SECRET not set in .env");
    err.statusCode = 500; // Internal Server Error
    throw err;
  }

  // Generate token
  const token = jwt.sign(
    { id: admin._id, role: admin.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { token, role: admin.role };
};

// Create Seller
const createSeller = async (data) => {
  const { name, email, mobile, country, state, skills, password } = data;

  
  if (!name || !email || !password) {
    const err = new Error("Name, email, and password are required");
    err.statusCode = 400; 
    throw err;
  }

 
  const existing = await Seller.findOne({ email });
  if (existing) {
    const err = new Error("Seller already exists");
    err.statusCode = 400; 
    throw err;
  }

  
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create seller
  const seller = await Seller.create({
    name,
    email,
    mobile,
    country,
    state,
    skills,
    password: hashedPassword
  });

  return seller;
};

// List Sellers with Pagination
const listSellers = async (page = 1, limit = 10) => {
  page = parseInt(page);
  limit = parseInt(limit);

  const skip = (page - 1) * limit;
  const sellers = await Seller.find().skip(skip).limit(limit);
  const total = await Seller.countDocuments();

  return { sellers, total, page, limit };
};

module.exports = {
  adminLogin,
  createSeller,
  listSellers
};
