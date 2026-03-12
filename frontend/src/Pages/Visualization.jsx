import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const apiUrl = import.meta.env.VITE_API_URL;

const Visualization = () => {
  const [marks, setMarks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${apiUrl}/marks/my-marks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMarks(res.data);
      } catch (error) {
        console.error("Failed to fetch marks:", error.message);
      }
    };

    fetchMarks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">

      {/* BACK BUTTON OUTSIDE CARD */}
      <div className="max-w-6xl mx-auto mb-4">
        <button
          onClick={() => navigate("/student")}
          className="px-4 py-2 bg-white shadow rounded-lg text-slate-700 
                     hover:bg-indigo-600 hover:text-white transition"
        >
          ← Go Back
        </button>
      </div>

      {/* CARD */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        {/* TITLE */}
        <h3 className="text-2xl md:text-3xl font-bold text-center text-slate-800 mb-6">
          Your Marks Overview
        </h3>

        {/* CHART BOX */}
        <div className="w-full h-87.5 md:h-105">

          {marks.length === 0 ? (
            <p className="text-center text-gray-500 mt-10">
              No marks data available.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={marks}
                margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subjectName" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="marksObtained" name="Marks Obtained" />
                <Bar dataKey="totalMarks" name="Total Marks" />
              </BarChart>
            </ResponsiveContainer>
          )}

        </div>
      </div>
    </div>
  );
};

export default Visualization;