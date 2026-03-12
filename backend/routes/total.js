import Student from "../models/student.js";
import Teacher from "../models/Teacher.js";
import Subject from "../models/Subject.js";

// Get total number of students
const getTotalStudents = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalTeachers = await Teacher.countDocuments();
    const totalSubjects = await Subject.countDocuments();

    res.json({
      totalStudents,
      totalTeachers,
      totalSubjects
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default getTotalStudents;