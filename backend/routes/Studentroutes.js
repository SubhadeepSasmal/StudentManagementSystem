import express from "express";
const router = express.Router();

import { verifyToken, allowRoles } from "../Middleware/authMiddleware.js";
import Student from "../models/student.js";
import Marks from "../models/Marks.js";


// Route to fetch logged-in student's data
router.get("/me", verifyToken, allowRoles("student"), async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Get subjects directly from student's `subjectname` array
router.get('/my-subjects', verifyToken, allowRoles('student'), async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    if (!student) return res.status(404).json({ message: 'Student not found' });

    res.json({ subjects: student.subjectname });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET marks for a specific subject for the logged-in student
router.get(
  "/my-marks/:subjectName",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    try {

      const subjectName = decodeURIComponent(req.params.subjectName);

      const student = await Student.findOne({ userId: req.user._id });
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      const marks = await Marks.find({
        studentId: student._id,
        subjectName: subjectName
      });

      console.log("Fetched marks:", marks);

      res.json(marks);

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);


// GET average marks for a subject and assessment type
router.get(
  "/subject-average/:subjectName/:assessmentType",
  verifyToken,
  allowRoles("student"),
  async (req, res) => {
    try {
      const { subjectName, assessmentType } = req.params;

      // subject spelling safe korte regex use kora holo
      const marks = await Marks.find({
        subjectName: new RegExp(`^${subjectName}$`, "i"),
        assessmentType: assessmentType,
      });

      if (marks.length === 0) {
        return res.json({ averageMarks: 0 });
      }

      const total = marks.reduce(
        (sum, m) => sum + Number(m.marksObtained),
        0
      );

      const avg = total / marks.length;

      res.json({ averageMarks: avg });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

export default router;