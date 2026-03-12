import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const apiurl = import.meta.env.VITE_API_URL;

const StudentList = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);


  const perPage = 10;

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${apiurl}/auth/students`);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    await axios.delete(`${apiurl}/auth/students/${deleteId}`);
    setDeleteId(null);
    fetchStudents();
    alert("Student deleted successfully");
  };

  /* ---------------- FILTER ---------------- */
  let filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ---------------- SORT ---------------- */
  if (sort === "class") filtered.sort((a, b) => a.class.localeCompare(b.class));
  if (sort === "year") filtered.sort((a, b) => a.year.localeCompare(b.year));

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-blue-50 to-purple-100 p-6">

      {/* Back */}
      <button
        onClick={() => navigate("/manage-students")}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg mb-4"
      >
        ← Go Back
      </button>

      <div className="max-w-6xl mx-auto mt-16 bg-white/50 backdrop-blur-xl rounded-3xl shadow-2xl p-6">

        <h2 className="text-2xl md:text-3xl font-semibold text-blue-900 mb-6 text-center">
          Existing Students
        </h2>

        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">

          <input
            placeholder="Search student by name..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400"
          />

          <select
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300"
          >
            <option value="">Sort</option>
            <option value="class">Sort by Class</option>
            <option value="year">Sort by Year</option>
          </select>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          {loading ? (
            /* Skeleton */
            <div className="space-y-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            /* Not found */
            <div className="text-center py-16 text-gray-500 text-lg">
              {search ? "❌ Student not found" : "📭 No students available"}
            </div>
          ) : (
            <table className="min-w-full border rounded-xl overflow-hidden">

              <thead className="bg-blue-100 text-blue-900">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3">Reg</th>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Year</th>
                  <th className="px-4 py-3">Subjects</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {paginated.map((s) => (
                  <tr key={s._id} className="border-t bg-white/70">

                    <td className="px-4 py-3">{s.name}</td>
                    <td className="px-4 py-3">{s.email}</td>
                    <td className="px-4 py-3">{s.registrationNo}</td>
                    <td className="px-4 py-3">{s.class}</td>
                    <td className="px-4 py-3">{s.year}</td>

                    {/* Subject badges */}
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {s.subjectname?.map((sub, idx) => (
                          <span
                            key={idx}
                            className="bg-blue-200 text-blue-900 px-2 py-1 rounded-full text-xs"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Buttons */}
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        onClick={() => setDeleteId(s._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full text-sm"
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}
        </div>

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center mt-6 gap-2 flex-wrap">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded-full ${page === i + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* DELETE MODAL */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-2xl shadow-xl text-center max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-3">
              Confirm Delete?
            </h3>

            <p className="text-gray-600 mb-5">
              This student will be permanently removed.
            </p>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 rounded-full bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-full bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default StudentList;
