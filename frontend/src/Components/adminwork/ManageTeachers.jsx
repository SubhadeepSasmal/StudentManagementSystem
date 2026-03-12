import { useNavigate } from "react-router-dom";

const ManageTeachers = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-blue-50 to-purple-100 p-6 relative">

      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate("/admin")}
        className="fixed top-6 left-6 z-50 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg transition"
      >
        ← Go Back
      </button>

      {/* 🧊 Glass Card */}
      <div className="max-w-3xl mx-auto mt-20 bg-white/50 backdrop-blur-xl rounded-3xl shadow-2xl p-8 text-center">

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-900 mb-8">
          Manage Teachers
        </h2>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-5 justify-center">

          <button
            onClick={() => navigate("/add-teacher")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-lg transition transform hover:scale-105 w-full md:w-auto"
          >
            ➕ Add Teacher
          </button>

          <button
            onClick={() => navigate("/teacher-list")}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-2xl shadow-lg transition transform hover:scale-105 w-full md:w-auto"
          >
            📋 View Teacher List
          </button>

        </div>
      </div>
    </div>
  );
}

export default ManageTeachers;
