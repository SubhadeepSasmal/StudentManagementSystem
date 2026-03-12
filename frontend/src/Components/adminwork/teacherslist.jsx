import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const apiurl = import.meta.env.VITE_API_URL;

const TeacherList = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [deleteId, setDeleteId] = useState(null);

  // 🔎 Search state
  const [search, setSearch] = useState("");

  // 📄 Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const teachersPerPage = 10;

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await axios.get(`${apiurl}/auth/teachers`);
        setTeachers(res.data);
      } catch (error) {
        console.error("Error fetching teachers:", error);
      }
    };
    fetchTeachers();
  }, []);

  // 🔎 Filter teachers
  const filteredTeachers = teachers.filter((t) =>
    `${t.name} ${t.email} ${t.subject}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // 📄 Pagination logic
  const indexOfLast = currentPage * teachersPerPage;
  const indexOfFirst = indexOfLast - teachersPerPage;
  const currentTeachers = filteredTeachers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredTeachers.length / teachersPerPage);

  const confirmRemove = async () => {
    try {
      await axios.delete(`${apiurl}/auth/teachers/${deleteId}`);
      setTeachers(teachers.filter((t) => t._id !== deleteId));
      setDeleteId(null);
    } catch (error) {
      console.error("Error removing teacher:", error);
      alert("Failed to remove teacher");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6">

      <div className="max-w-6xl mx-auto">

        {/* 🔹 Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

          <button
            onClick={() => navigate("/manage-teachers")}
            className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition w-fit"
          >
            ← Go Back
          </button>

          {/* 🔎 Search */}
          <input
            type="text"
            placeholder="Search teacher..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 focus:border-blue-500 outline-none w-full sm:w-72"
          />
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
          Teacher List
        </h2>

        {/* 🔹 Table */}
        <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm sm:text-base">
              <thead className="bg-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Subject</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {currentTeachers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-8 text-gray-400">
                      No teachers found
                    </td>
                  </tr>
                ) : (
                  currentTeachers.map((t) => (
                    <tr key={t._id} className="border-t border-slate-700 hover:bg-slate-750">
                      <td className="px-4 py-3">{t.name}</td>
                      <td className="px-4 py-3">{t.email}</td>
                      <td className="px-4 py-3">{t.subject}</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => setDeleteId(t._id)}
                          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* 📄 Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 p-4 border-t border-slate-700">

              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 rounded bg-slate-700 disabled:opacity-40"
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    currentPage === i + 1
                      ? "bg-blue-600"
                      : "bg-slate-700 hover:bg-slate-600"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 rounded bg-slate-700 disabled:opacity-40"
              >
                Next
              </button>

            </div>
          )}
        </div>
      </div>

      {/* 🔥 Confirm Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-xl shadow-xl p-6 w-full max-w-sm text-center">
            <h3 className="text-lg font-semibold mb-3">
              Remove this teacher?
            </h3>
            <p className="text-gray-400 mb-6">
              This action cannot be undone.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeleteId(null)}
                className="px-5 py-2 rounded-lg bg-slate-600 hover:bg-slate-500"
              >
                No
              </button>

              <button
                onClick={confirmRemove}
                className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-500"
              >
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TeacherList;
