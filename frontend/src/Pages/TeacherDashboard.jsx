import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// API URL
const apiUrl = import.meta.env.VITE_API_URL;

const TeacherDashboard = () => {
  // Context
  const { token } = useContext(AuthContext);
  // State
  const [teacher, setTeacher] = useState(null);
  const [subjectCount, setSubjectCount] = useState(0);
  const [subjects, setSubjects] = useState([]);

  // Navigation
  const navigate = useNavigate();

  // Fetch teacher info and subjects
  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const res = await axios.get(`${apiUrl}/teacher/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTeacher(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    // Fetch subjects
    const fetchSubjects = async () => {
      try {
        const res = await axios.get(`${apiUrl}/teacher/my-subjects`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Map subject names
        setSubjects(res.data);
        // Update subject count
        setSubjectCount(res.data.length);

      } catch (err) {
        console.error("Failed to fetch subjects:", err);
      }
    };

    fetchTeacher();
    fetchSubjects();
  }, [token]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* HEADER */}
      <header className="bg-indigo-700 text-white py-4 text-center text-xl font-semibold shadow">
        Teacher Dashboard
      </header>

      {/* BODY */}
      <div className="flex flex-col lg:flex-row gap-6 p-6 flex-1 max-w-7xl mx-auto w-full">

        {/* SIDEBAR */}
        <aside className="bg-indigo-700 text-white rounded-2xl shadow-lg p-6 w-full lg:w-72 flex flex-col justify-between">

          <div>
            <h3 className="text-2xl text-center font-semibold mb-3">
              Welcome, <br />
              {teacher ? teacher.name : "Loading..."}
            </h3>

            {teacher && (
              <p className="text-indigo-100 text-xl text-center">
                Email: {teacher.email}
              </p>
            )}
          </div>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-white text-indigo-700 font-semibold py-2 px-4 rounded-lg shadow
  hover:bg-indigo-100 transform hover:scale-105 hover:shadow-lg 
  transition duration-300 cursor-pointer"
          >
            Logout
          </button>
        </aside>

        {/* MAIN PANEL */}
        <main className="flex-1 bg-white rounded-2xl shadow-lg p-6">

          <h3 className="text-xl font-bold text-slate-800 mb-6">
            Teaching Summary
          </h3>

          {/* SUMMARY CARD */}
          <div className="bg-slate-50 border rounded-xl p-5 mb-8">
            <p className="text-slate-700">
              <span className="font-semibold">Total Subjects Assigned:</span>{" "}
              <span className="text-indigo-600 font-bold">
                {subjectCount}
              </span>
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <button
              onClick={() => navigate("/teacher-subjects")}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow
    hover:bg-indigo-700 transform hover:scale-105 hover:shadow-lg
    transition duration-300 cursor-pointer"
            >
              View Subjects
            </button>

            <button

              onClick={() => navigate(`/enter-marks/${subjects}`)}
              className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold shadow
    hover:bg-green-700 transform hover:scale-105 hover:shadow-lg
    transition duration-300 cursor-pointer"
            >
              Upload Subject Marks
            </button>

          </div>

        </main>
      </div>

      {/* FOOTER */}
      <footer className="text-center text-sm py-4 bg-blue-100 text-gray-600">
        © {new Date().getFullYear()} Teacher Dashboard - All rights reserved.
      </footer>
    </div>
  );
};

export default TeacherDashboard;