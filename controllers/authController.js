const Student = require("../models/Student");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// ==============================
// Register Student
// ==============================
const registerStudent = async (req, res) => {
  try {
    const { name, rollNo, mobile, email, password } = req.body;

    if (!name || !rollNo || !mobile || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    // Check Roll Number
    const rollExists = await Student.findOne({
      rollNo: rollNo.toUpperCase(),
    });

    if (rollExists) {
      return res.status(400).json({
        success: false,
        message: "Roll Number already exists",
      });
    }

    // Check Email
    const emailExists = await Student.findOne({
      email: email.toLowerCase(),
    });

    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Create Student
    const student = await Student.create({
      name,
      rollNo,
      mobile,
      email,
      password,
      profileImage: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token: generateToken(student._id),
      student: {
        id: student._id,
        name: student.name,
        rollNo: student.rollNo,
        mobile: student.mobile,
        email: student.email,
        profileImage: student.profileImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Login Student
// ==============================
const loginStudent = async (req, res) => {
  try {
    const { rollNo, password } = req.body;

    if (!rollNo || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter Roll Number and Password",
      });
    }

    // Find Student
    const student = await Student.findOne({
      rollNo: rollNo.toUpperCase(),
    });

    if (!student) {
      return res.status(401).json({
        success: false,
        message: "Invalid Roll Number",
      });
    }

    // Compare Password
    const isMatch = await student.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token: generateToken(student._id),
      student: {
        id: student._id,
        name: student.name,
        rollNo: student.rollNo,
        mobile: student.mobile,
        email: student.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Student Profile
// ==============================

const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    student: {
      _id: req.student._id,
      name: req.student.name,
      rollNo: req.student.rollNo,
      mobile: req.student.mobile,
      email: req.student.email,
      profileImage: req.student.profileImage,
    },
  });
};

const updateProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.student._id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    student.name = req.body.name || student.name;
    student.mobile = req.body.mobile || student.mobile;
    student.email = req.body.email || student.email;

    if (req.file) {
      student.profileImage = req.file.filename;
    }

    await student.save();

    res.json({
      success: true,
      message: "Profile Updated Successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerStudent,
  loginStudent,
  getProfile,
  updateProfile,
};