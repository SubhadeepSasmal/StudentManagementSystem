
import { useNavigate } from "react-router-dom";

const ManageStudents = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-6 relative">

      {/* Back Button */}
      <button
        onClick={() => navigate("/admin")}
        className="fixed top-6 left-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-md transition"
      >
        ← Go Back
      </button>

      {/* Main Card */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 mt-16">

        {/* Title */}
        <h2 className="text-2xl font-semibold text-blue-900 mb-6 text-center">
          Manage Students
        </h2>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 shadow-sm mb-8">
          <ul className="space-y-2 text-gray-700">
            <li>📚 Add or remove student records</li>
            <li>📋 View and manage student data</li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4">

          <button
            onClick={() => navigate("/add-student")}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-full font-medium shadow-md transition"
          >
            ➕ Add New Student
          </button>

          <button
            onClick={() => navigate("/student-list")}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-full font-medium shadow-md transition"
          >
            📄 View Student List
          </button>

        </div>
      </div>
    </div>
  );
}

export default ManageStudents;
