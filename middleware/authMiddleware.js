const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const protect = async (req, res, next) => {
  try {
    let token;

    // Check Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find student (exclude password)
      req.student = await Student.findById(decoded.id).select("-password");

      if (!req.student) {
        return res.status(401).json({
          success: false,
          message: "Student not found",
        });
      }

      return next();
    }

    return res.status(401).json({
      success: false,
      message: "Not authorized. Token missing.",
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = { protect };