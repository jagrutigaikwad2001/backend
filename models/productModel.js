import mongoose from "mongoose";

const brandSchema = new mongoose.Schema({
  brandName: String,
  detail: String,
  image: String,
  price: Number,
});

const productSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },
  productName: String,
  productDescription: String,
  brands: [brandSchema],
});

export default mongoose.model("Product", productSchema);
