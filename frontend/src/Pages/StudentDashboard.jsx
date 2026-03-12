import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const COLORS = ["#4f46e5", "#f97316"];

// API URL
const apiUrl = import.meta.env.VITE_API_URL;

// COMPONENT
const StudentDashboard = () => {
  // STATE
  const [studentData, setStudentData] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [marksData, setMarksData] = useState([]);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  // FETCH STUDENT DATA
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(`${apiUrl}/student/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setStudentData(res.data);
        setSubjects(res.data.subjectname || []);
      } catch (err) {
        console.error("Student fetch error:", err);
      }
    };
    if (token) fetchStudent();
  }, [token]);

  // FETCH MARKS DATA
  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const res = await axios.get(`${apiUrl}/marks/my-marks`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const processed = res.data.map((mark) => ({
          subject: mark.subjectName,
          percentage: Number(
            ((mark.marksObtained / mark.totalMarks) * 100).toFixed(2)
          ),
        }));

        setMarksData(processed);
      } catch (err) {
        console.error("Marks fetch error:", err);
      }
    };
    if (token) fetchMarks();
  }, [token]);

  // CGPA DATA
  const cgpaData = [
    { name: "Achieved", value: studentData ? parseFloat(studentData.gpa) : 0 },
    { name: "Remaining", value: studentData ? 4 - parseFloat(studentData?.gpa || 0) : 4 },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-indigo-100 flex flex-col">

      {/* HEADER */}
      <header className="bg-indigo-700 text-white py-4 text-center text-xl font-semibold shadow">
        Student Portal Dashboard
      </header>

      <div className="flex flex-col lg:flex-row gap-6 p-6 flex-1">

        {/* SIDEBAR */}
        <aside className="bg-white rounded-2xl shadow-lg p-5 w-full lg:w-80 border">

          {studentData ? (
            <div className="bg-linear-to-r from-indigo-600 to-indigo-500 text-white p-5 rounded-xl shadow">

              <h3 className="text-2xl font-bold">
                {studentData.name}
              </h3>

              <div className="mt-3 text-sm space-y-1 opacity-95">
                <p>Reg No: {studentData.registrationNo}</p>
                <p>Class: {studentData.class}</p>
                <p>Admission Year: {studentData.year}</p>
              </div>
            </div>
          ) : (
            <p>Loading profile...</p>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={() => navigate("/studentdashboard/visualization")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg shadow 
    transform hover:scale-105 hover:shadow-lg transition duration-300"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/")}
              className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg shadow 
    transform hover:scale-105 hover:shadow-lg transition duration-300"
            >
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 bg-white rounded-2xl shadow-lg p-6 border">

          {/* SUBJECTS */}
          {/* SUBJECTS */}
          <div className="mb-12">

            {/* HEADING */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-8 w-1.5 bg-indigo-600 rounded-full"></div>

              <h3 className="text-2xl font-bold tracking-tight text-slate-900!">
                Your Subjects
              </h3>

            </div>

            {/* SUBJECT CARDS */}
            <div className="flex flex-wrap gap-4">

              {subjects.length > 0 ? (
                subjects.map((subj, index) => (
                  <div
                    key={index}
                    className="
            px-5 py-2.5 
            bg-white 
            border border-slate-200 
            text-slate-800 
            rounded-xl 
            text-sm font-semibold 
            shadow-sm
            transition-all duration-200 ease-out
            hover:shadow-md 
            hover:-translate-y-1 
            hover:bg-indigo-600 
            hover:text-white 
            hover:border-indigo-600
            cursor-pointer
          "
                    onClick={() => navigate(`/studentsubjectmarks/${subj}`)}
                  >
                    {subj}
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No subjects assigned</p>
              )}

            </div>
          </div>

          {/* GRAPHS */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* CGPA */}
            <div className="bg-slate-50 rounded-xl p-5 shadow">
              <h4 className="text-center font-semibold mb-4 text-slate-800">
                CGPA Overview
              </h4>

              <div className="w-full h-64">
                {studentData ? (
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={cgpaData} dataKey="value" outerRadius={90} label>
                        {cgpaData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-center">Loading CGPA...</p>
                )}
              </div>
            </div>

            {/* MARKS */}
            <div className="bg-slate-50 rounded-xl p-5 shadow">
              <h4 className="text-center font-semibold mb-4 text-slate-800">
                Subject Performance
              </h4>

              <div className="w-full h-64">
                {marksData.length > 0 ? (
                  <ResponsiveContainer>
                    <BarChart data={marksData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="subject" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="percentage" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-center">No marks data</p>
                )}
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* FOOTER */}
      <footer className="text-center text-sm py-4 bg-blue-100 text-gray-600">
        © {new Date().getFullYear()} Student Portal - All rights reserved.
      </footer>
    </div>
  );
}

export default StudentDashboard;