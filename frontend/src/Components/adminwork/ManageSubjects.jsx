import { useNavigate } from "react-router-dom";

const ManageSubjects = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-8 relative">

      {/* Go Back Button (top-left like before) */}
      <button
        onClick={() => navigate("/admin")}
        className="absolute top-4 left-4 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full shadow-md transition"
      >
        ← Go Back
      </button>

      {/* Main Card */}
      <div className="flex items-center justify-center min-h-[80vh]">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 md:p-8 text-center">

          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-8">
            Manage Subjects
          </h2>

          <div className="flex flex-col gap-4">

            <button
              onClick={() => navigate("/add-subject")}
              className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl shadow-md transition font-semibold"
            >
              ➕ Add Subject
            </button>

            <button
              onClick={() => navigate("/subject-list")}
              className="bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl shadow-md transition font-semibold"
            >
              📚 Subject List
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ManageSubjects;