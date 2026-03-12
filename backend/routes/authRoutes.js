import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import User from '../models/User.js';
import Student from '../models/student.js';
import Admin from '../models/admin.js';
import Teacher from '../models/Teacher.js';
import Subject from '../models/Subject.js';
import sendEmail from '../utils/sendEmail.js';

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET;
console.log('jwt is', JWT_SECRET);

// Import bcrypt and jwt
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Initialize router
const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // ✅ Role validation
    const validRoles = ["student", "teacher", "admin"];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // ✅ Check duplicate email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    // ✅ Role based details
    if (role === "student") {
      await Student.create({
        userId: newUser._id,
        ...req.body
      });
    }

    if (role === "teacher") {
      await Teacher.create({
        userId: newUser._id,
        ...req.body
      });
    }

    if (role === "admin") {
      await Admin.create({
        userId: newUser._id,
        ...req.body
      });
    }

    res.status(201).json({ message: "✅ Register successful" });

  } catch (err) {
    res.status(500).json({ "error": err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // compare encrypted password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Forgot Password
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    // generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetOTP = otp;
    user.resetOTPExpire = Date.now() + 5 * 60 * 1000; // 5 minutes
    await user.save();

    await sendEmail(
      email,
      "Your OTP for Password Reset",
      `Your OTP is: ${otp}. It will expire in 5 minutes.`
    );

    res.json({ message: "OTP sent to your email ✅" });
    console.log("OTP sent:", otp);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// otp verification
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    console.log("DB OTP:", user.resetOTP);
    console.log("Input OTP:", otp);

    // Check OTP validity
    if (!user || user.resetOTP !== otp) {
      return res.status(400).json({ message: "Invalid OTP ❌" });
    }

    // Check OTP expiration
    if (user.resetOTPExpire < Date.now()) {
      return res.status(400).json({ message: "OTP expired ❌" });
    }

    res.json({ message: "OTP verified ✅" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Reset Password
router.post("/resetPassword", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check empty fields
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save new password
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password reset successful ✅" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Resend OTP
router.post("/resend-otp", async (req, res) => {
  const { email } = req.body;

  try {

    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000); // new OTP

    user.resetOTP = otp;
    user.resetOTPExpire = Date.now() + 5 * 60 * 1000; // 5 minutes
    await user.save();

    console.log("New OTP sent:", otp);

    await sendEmail(
      email,
      "Your New OTP for Password Reset",
      `Your new OTP is: ${otp}. It will expire in 5 minutes.`
    );

    res.json({ message: "✅ New OTP sent successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get All Students
router.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete Student
router.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // Delete user too
    await User.findByIdAndDelete(student.userId);
    await Student.findByIdAndDelete(req.params.id);

    res.json({ message: 'Student removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get All Teachers
router.get('/teachers', async (req, res) => {
  try {
    const teachers = await Teacher.find();
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete Teacher
router.delete('/teachers/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) return res.status(404).json({ message: 'Teacher not found' });

    await User.findByIdAndDelete(teacher.userId);
    await Teacher.findByIdAndDelete(req.params.id);

    res.json({ message: 'Teacher removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get All Subjects
router.get('/subjects', async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;