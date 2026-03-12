import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext";

// API URL
const apiUrl = import.meta.env.VITE_API_URL;

// Subject Marks Component
const SubjectMarks = () => {
  // Hooks
  const { subjectName } = useParams();
  const { token } = useContext(AuthContext);

  // Navigation
  const navigate = useNavigate();

  // State
  const [marks, setMarks] = useState([]);
  let [averages, setAverages] = useState({});
  const [loading, setLoading] = useState(true);

  // Encode subject name for URL safety
  const encodedSubject = encodeURIComponent(subjectName);
  
  // Fetch marks for the subject
  const fetchMarks = async () => {
    if (!token) return;
    setLoading(true);
    
    try {
      const res = await axios.get(
        `${apiUrl}/student/my-marks/${encodedSubject}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMarks(res.data);
      
    } catch (err) {
      console.error("Failed to fetch marks:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch averages for different assessment types
  const fetchAverages = async (types) => {
    try {
      const averagesObj = {};

      await Promise.all(
        types.map(async (type) => {
          const res = await axios.get(
            `${apiUrl}/student/subject-average/${encodedSubject}/${type}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          averagesObj[type] = res.data.averageMarks;
        })
      );

      setAverages(averagesObj);
    } catch (err) {
      console.error("Failed to fetch averages:", err);
    }
  };

  useEffect(() => {
    fetchMarks();
  }, [subjectName, token]);

  useEffect(() => {
    if (marks.length > 0) {
      const types = [...new Set(marks.map((m) => m.assessmentType))];
      fetchAverages(types);
    }
  }, [marks]);

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/student")}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg transform hover:scale-105 active:scale-95 transition duration-300"
      >
        ← Go Back
      </button>

      {/* PAGE CARD */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-4 md:p-6">

        {/* TOP BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">


          {/* HEADER FIXED */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold 
                         flex flex-wrap items-center text-center gap-2 
                         text-slate-800!">

            <span className=" text-slate-800!">Marks for</span>

            <span className="text-indigo-600 warp-break-words">
              {subjectName}
            </span>

          </h2>
        </div>

        {/* LOADING */}
        {loading ? (
          <p className="text-gray-500">Loading marks...</p>
        ) : marks.length === 0 ? (
          <p className="text-gray-500">No marks found for this subject.</p>
        ) : (

          <div className="overflow-x-auto">
            <table className="min-w-full border border-slate-200 rounded-lg overflow-hidden">

              <thead className="bg-indigo-600 text-white text-xs md:text-sm">
                <tr>
                  <th className="px-4 py-3 text-left">Assessment</th>
                  <th className="px-4 py-3 text-left">Marks</th>
                  <th className="px-4 py-3 text-left">Total Marks</th>
                  <th className="px-4 py-3 text-left">Percentage</th>
                </tr>
              </thead>

              <tbody className="text-xs md:text-sm text-slate-700">
                {marks.map((m, i) => {
                  averages = ((m.marksObtained / m.totalMarks) * 100).toFixed(2);

                  return (
                    <tr
                      key={m._id}
                      className={`border-t ${i % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-indigo-50 transition`}
                    >
                      <td className="px-4 py-3 font-medium">
                        {m.assessmentType}
                      </td>

                      <td className="px-4 py-3">
                        {m.marksObtained}
                      </td>

                      <td className="px-4 py-3">
                        {m.totalMarks}
                      </td>

                      <td className="px-4 py-3 font-semibold text-indigo-700">
                        {averages} %
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default SubjectMarks;