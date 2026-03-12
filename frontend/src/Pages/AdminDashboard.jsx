import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

// API URL
const apiurl = import.meta.env.VITE_API_URL;

// Admin Dashboard Component
const AdminDashboard = () => {
  // State to hold the statistics
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalSubjects: 0,
  });
  // Navigation
  const navigate = useNavigate();

  // Fetch statistics
  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get(`${apiurl}/total`);
      setStats(res.data);
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-blue-50 to-indigo-100">

      {/* Body */}
      <div className="flex flex-col lg:flex-row gap-6 px-4 md:px-10 py-8 flex-1">

        {/* Sidebar */}
        <aside className="lg:w-64 w-full bg-blue-900 text-white rounded-2xl shadow-lg p-6 flex flex-col">

          {/* TOP PART */}
          <div>
            <h3 className="text-xl font-semibold text-center">
              Admin Panel
            </h3>

            <p className="text-sm text-center opacity-90 mt-2">
              Manage students, teachers, and subjects
            </p>
          </div>

          {/* PUSH SPACE */}
          <div className="flex-1"></div>
        </aside>

        {/* Main */}
        <main className="flex-1 bg-white rounded-2xl shadow-xl p-6 md:p-8">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">

            <div className="bg-blue-50 rounded-xl p-5 shadow 
  transition duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-blue-100 cursor-pointer">
              <p className="text-gray-600 text-sm">Total Students</p>
              <p className="text-2xl font-bold text-blue-900">
                {stats.totalStudents}
              </p>
            </div>

            <div className="bg-blue-50 rounded-xl p-5 shadow 
  transition duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-blue-100 cursor-pointer">
              <p className="text-gray-600 text-sm">Total Teachers</p>
              <p className="text-2xl font-bold text-blue-900">
                {stats.totalTeachers}
              </p>
            </div>

            <div className="bg-blue-50 rounded-xl p-5 shadow 
  transition duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-blue-100 cursor-pointer">
              <p className="text-gray-600 text-sm">Subjects Offered</p>
              <p className="text-2xl font-bold text-blue-900">
                {stats.totalSubjects}
              </p>
            </div>

          </div>


          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

            <button
              onClick={() => navigate("/manage-students")}
              className="bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl shadow font-semibold transform hover:scale-105 transition duration-300"
            >
              🎓 Manage Students
            </button>

            <button
              onClick={() => navigate("/manage-teachers")}
              className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl shadow font-semibold transform hover:scale-105 transition duration-300"
            >
              👩‍🏫 Manage Teachers
            </button>

            <button
              onClick={() => navigate("/manage-subjects")}
              className="bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl shadow font-semibold transform hover:scale-105 transition duration-300"
            >
              📚 Manage Subjects
            </button>

          </div>
        </main>
        {/* BOTTOM LOGOUT */}
        <button
          onClick={() => navigate("/")}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-full font-medium shadow transform hover:scale-105 hover:shadow-lg transition duration-300"
        >
          Logout
        </button>
      </div>

      {/* Footer */}
      <footer className="text-center text-sm py-4 bg-blue-100 text-gray-600">
        © {new Date().getFullYear()} Admin Panel - All rights reserved.
      </footer>
    </div>
  );
}

export default AdminDashboard;
