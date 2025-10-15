import * as productService from "../services/productService.js";

export const addProduct = async (req, res, next) => {
  try {
    const product = await productService.addProduct(req.user.id, req.body);
    res.status(201).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

export const listProducts = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await productService.listProducts(req.user.id, page, limit);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const result = await productService.deleteProduct(req.user.id, req.params.id);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};
