const jwt = require("jsonwebtoken");

const protect = (role) => {
  return (req, res, next) => {
    try {
      // Get token from Authorization header
      const authHeader = req.headers.authorization;
      console.log('authHeader',authHeader);
      
      if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
      }

      const token = authHeader.split(" ")[1]; // Bearer <token>
      if (!token) {
        return res.status(401).json({ message: "No token provided" });
      }

      
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Check role if specified
      if (role && decoded.role !== role) {
        return res.status(403).json({ message: "Access denied" });
      }

      req.user = decoded;
      next();
    } catch (err) {
      console.error(err);
      res.status(401).json({ message: "Invalid token" });
    }
  };
};

module.exports = protect;
