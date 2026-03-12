import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../Context/AuthContext";

// API URL
const apiUrl = import.meta.env.VITE_API_URL;

// Subject List Component
const SubjectList = () => {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const { token } = useContext(AuthContext);

  // Fetch subjects on component mount
  useEffect(() => {

    // Fetch subjects from API
    const fetchSubjects = async () => {
      try {
        const res = await axios.get(`${apiUrl}/subjects/all-subjects`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSubjects(res.data.subjects);
      } catch (err) {
        console.error("Error fetching subjects:", err);
      }
    };
    fetchSubjects();
  }, [token]);

  // Handle subject removal
  const handleRemove = async (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      try {
        await axios.delete(`${apiUrl}/subjects/delete/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSubjects(subjects.filter((s) => s._id !== id));

      } catch (err) {
        alert(err.message || "Failed to delete subject.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-4 md:p-8">

      {/* Go Back Button */}
      <button
        onClick={() => navigate('/manage-subjects')}
        className="mb-6 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full shadow-md transition"
      >
        ← Go Back
      </button>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-4 md:p-6">

        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-6 text-center">
          Subject List
        </h2>

        {/* Table wrapper for mobile scroll */}
        <div className="overflow-x-auto">

          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">

            <thead className="bg-blue-600 text-white text-sm md:text-base">
              <tr>
                <th className="px-4 py-3 text-left">Sub Name</th>
                <th className="px-4 py-3 text-left">Code</th>
                <th className="px-4 py-3 text-left">Teachers Name</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="text-gray-700 text-sm md:text-base">
              {subjects.length > 0 ? (
                subjects.map((s) => (
                  <tr
                    key={s._id}
                    className="border-b hover:bg-blue-50 transition"
                  >
                    <td className="px-4 py-3">{s.subName}</td>
                    <td className="px-4 py-3 font-medium text-blue-700">{s.code}</td>
                    <td className="px-4 py-3">{s.teacherName}</td>

                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => handleRemove(s._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg shadow transition"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-6 text-gray-500"
                  >
                    No subjects found
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
};

export default SubjectList;
