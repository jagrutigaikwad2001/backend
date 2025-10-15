import * as sellerService from "../services/sellerService.js";

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await sellerService.sellerLogin({ email, password });
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};
