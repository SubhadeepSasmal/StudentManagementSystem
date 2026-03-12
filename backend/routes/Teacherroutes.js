import express from "express";
import Teacher from "../models/Teacher.js";
import Subject from "../models/Subject.js";
import Student from "../models/student.js";
import Marks from "../models/Marks.js";
import { verifyToken, allowRoles } from "../Middleware/authMiddleware.js";

const router = express.Router();


// ✅ Get teacher info
router.get("/me", verifyToken, allowRoles("teacher"), async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id });

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.json(teacher);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ Get subjects of logged-in teacher
router.get("/my-subjects", verifyToken, allowRoles("teacher"), async (req, res) => {
  try {
    const teacher = await Teacher.findOne({ userId: req.user._id });

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }
    // Verify teacher has subjects assigned
    if (!teacher.subject || teacher.subject.length === 0) {
      return res.status(404).json({ message: "No subjects assigned to this teacher" });
    }
    res.json(teacher.subject);

    //console.log("Fetched subjects", teacher.subject);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ Get students for subject
router.get(
  "/students-for-subject/:subjectName",
  verifyToken,
  allowRoles("teacher"),
  async (req, res) => {
    try {
      const { subjectName } = req.params;

      const subject = await Subject.findOne({ subName: subjectName });

      if (!subject) {
        return res.status(404).json({ message: "Subject not found" });
      }

      const students = await Student.find({
        subjectname: subjectName
      });

      res.json(students);

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);


// ✅ Add marks
router.post("/add-marks", verifyToken, allowRoles("teacher"), async (req, res) => {
  try {
    const {
      studentId,
      subjectName,
      marksObtained,
      totalMarks,
      assessmentType
    } = req.body;

    const newMarks = new Marks({
      studentId,
      subjectName,
      marksObtained,
      totalMarks,
      assessmentType,
      teacherId: req.user._id, // keep consistent
    });

    await newMarks.save();

    res.status(201).json({
      message: "Marks added successfully",
      marks: newMarks,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
