const adminService = require("../services/adminService");

const login = async (req, res, next) => {
  try {
    const result = await adminService.adminLogin(req.body);
    console.log('req>>>>>>>>>>>>>>',req.body);
    
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

const createSeller = async (req, res, next) => {
  try {
    const seller = await adminService.createSeller(req.body);
    res.status(201).json({ success: true, seller });
  } catch (err) {
    next(err);
  }
};

const listSellers = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await adminService.listSellers(page, limit);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  login,
  createSeller,
  listSellers
};
