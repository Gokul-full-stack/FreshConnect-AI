const express = require("express");

const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getProfile,
  updateProfile,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

// Register
router.post(
  "/register",
  upload.single("profileImage"),
  registerStudent
);

// Login
router.post("/login", loginStudent);

// Profile
router.get("/profile", protect, getProfile);

// Update Profile
router.put(
  "/profile",
  protect,
  upload.single("profileImage"),
  updateProfile
);

module.exports = router;