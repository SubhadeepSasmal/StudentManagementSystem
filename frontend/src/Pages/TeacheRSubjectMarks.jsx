import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import { AuthContext } from "../Context/AuthContext";
import Navbar from "../Components/Navbar";

// API URL
const apiurl = import.meta.env.VITE_API_URL;

// Teacher enters marks for students in a subject
const EnterMarks = () => {

  // Context & State
  const { token } = useContext(AuthContext);
  const { subjectName } = useParams();
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});
  const [assessmentType, setAssessmentType] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {

    // Fetch students for the subject
    const fetchStudents = async () => {
      try {

        // ✅ Get students for the subject
        const res = await axios.get(
          `${apiurl}/teacher/students-for-subject/${subjectName}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setStudents(res.data);

      } catch (err) {
        console.error(err);
      }
    };
    fetchStudents();
  }, [token, subjectName]);

// Handle mark input change
  const handleMarkChange = (studentId, value) => {
    setMarks((prev) => ({ ...prev, [studentId]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!assessmentType || !totalMarks) {
      setMessage("Please fill out Assessment Type and Total Marks.");
      return;
    }

    // Submit marks
    try {
      for (const student of students) {
        const obtainedMarks = marks[student._id];
        if (obtainedMarks !== undefined) {
          await axios.post(
            `${apiurl}/teacher/add-marks`,
            {
              studentId: student._id,
              subjectName,
              marksObtained: obtainedMarks,
              totalMarks,
              assessmentType,
            },
            { headers: { Authorization: `Bearer ${token}` } }
          );
        }
      }
      // ✅ Clear fields
      setMarks({});
      setAssessmentType("");
      setTotalMarks("");

      // ✅ Show popup
      setMessage("Marks submitted successfully!");
      setShowModal(true);

    } catch (err) {
      console.error(err);
      setMessage("Error submitting marks.");
      setShowModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* NAVBAR */}
      <Navbar />

      {/* Page wrapper */}
      <div className="max-w-6xl mx-auto p-4 md:p-8">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">

          {/* Header */}
          <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-800 mb-8">
            Enter Marks for{" "}
            <span className="text-indigo-600">{subjectName}</span>
          </h2>

          {students.length === 0 ? (
            <p className="text-center text-gray-500">
              No students enrolled.
            </p>
          ) : (
            <form onSubmit={handleSubmit}>

              {/* Inputs row */}
              <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center">

                <input
                  type="text"
                  placeholder="Assessment Type (Quiz 1, Midterm...)"
                  value={assessmentType}
                  onChange={(e) => setAssessmentType(e.target.value)}
                  required
                  className="border border-slate-300 rounded-lg px-4 py-2 w-full md:w-72 focus:ring-2 focus:ring-indigo-400 outline-none"
                />

                <input
                  type="number"
                  placeholder="Total Marks"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  required
                  className="border border-slate-300 rounded-lg px-4 py-2 w-full md:w-48 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>

              {/* Table scroll wrapper */}
              <div className="overflow-x-auto rounded-lg border border-slate-200">

                <table className="min-w-full text-sm">

                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Registration</th>
                      <th className="px-4 py-3 text-left">Marks</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student, i) => (
                      <tr
                        key={student._id}
                        className={`border-t ${i % 2 === 0 ? "bg-white" : "bg-slate-50"
                          } hover:bg-indigo-50 transition`}
                      >
                        <td className="px-4 py-3 font-medium">
                          {student.name}
                        </td>

                        <td className="px-4 py-3">
                          {student.registrationNo}
                        </td>

                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={marks[student._id] || ""}
                            onChange={(e) =>
                              handleMarkChange(student._id, e.target.value)
                            }
                            required
                            className="border border-slate-300 rounded-md px-3 py-1 w-24 focus:ring-2 focus:ring-indigo-400 outline-none"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Submit button */}
              <div className="mt-8 text-center">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition font-semibold"
                >
                  Submit Marks
                </button>
              </div>

            </form>
          )}

          {/* POPUP MODAL */}
          {showModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">

              <div className="bg-white rounded-xl shadow-xl w-[90%] max-w-md p-6 text-center animate-fadeIn">

                <h3 className="text-lg font-semibold text-slate-800 mb-3">
                  Notification
                </h3>

                <p className="text-indigo-700 font-medium mb-5">
                  {message}
                </p>

                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  OK
                </button>

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default EnterMarks;