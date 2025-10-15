const Product = require("../models/productModel");

// Add a new product by the authenticated seller
const addProduct = async (sellerId, data) => {
  try {
    const { productName, productDescription, brands } = data;

    if (!productName || !productDescription || !brands || !brands.length) {
      const err = new Error(
        "All fields are required: productName, productDescription, and brands"
      );
      err.statusCode = 400;
      throw err;
    }

    const product = await Product.create({
      seller: sellerId,
      productName,
      productDescription,
      brands,
    });

    return product;
  } catch (err) {
    throw err;
  }
};

// Get product list with pagination (for authenticated seller)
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

// Delete a product by the authenticated seller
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
  addProduct,
  listProducts,
  deleteProduct,
};
