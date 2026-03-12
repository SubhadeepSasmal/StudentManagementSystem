import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// API URL
const apiUrl = import.meta.env.VITE_API_URL;

const TeacherSubjects = () => {

  // 🔑 Get token from AuthContext
  const { token } = useContext(AuthContext);

  // 📦 Store subjects
  const [subjects, setSubjects] = useState([]);

  // 🔁 Navigation hook
  const navigate = useNavigate();

  // 📡 Fetch teacher subjects from backend
  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await axios.get(`${apiUrl}/teacher/my-subjects`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSubjects(res.data);
      } catch (err) {
        console.error("Failed to fetch subjects:", err);
      }
    };

    if (token) fetchSubjects();

  }, [token]);

  return (

    // 🌍 Full page wrapper
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center px-4 font-[Poppins]">

      {/* 🔙 Fixed Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-6 left-4 sm:left-8 bg-blue-500 text-white 
        px-4 py-2 rounded-full shadow-lg
        hover:bg-blue-600 hover:scale-105 
        transition duration-300 z-50"
      >
        ← Go Back
      </button>

      {/* 📦 Main container */}
      <div className="w-full max-w-3xl mt-16">

        {/* 📄 Subject Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">

          {/* 🏷 Section Title */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold 
          text-center text-slate-800 mb-6">
            My Subjects
          </h2>

          {/* ❗ If no subjects */}
          {subjects.length === 0 ? (
            <p className="text-center text-gray-500">
              No subjects found.
            </p>
          ) : (

            // 📋 Subject List
            <ul className="space-y-4">

              {subjects.map((subject, index) => (
                <li key={index}>

                  <p
                    className="w-full bg-blue-500 text-white py-3 px-4
      rounded-full font-medium shadow
      hover:bg-blue-600 hover:-translate-y-1 hover:shadow-xl
      transition duration-300 text-center"
                  >
                    {subject}
                  </p>

                </li>
              ))}

            </ul>
          )}

        </div>

      </div>

    </div>
  );
};

export default TeacherSubjects;