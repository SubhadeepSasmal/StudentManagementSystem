import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

// API URL
const apiUrl = import.meta.env.VITE_API_URL;

// Add Subject Component
const AddSubject = () => {

  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  // ✅ Only letters & spaces
  const allowOnlyText = (value) => {
    return value.replace(/[^A-Za-z\s]/g, "");
  };

  // ✅ Capitalize words
  const capitalizeWords = (value) => {
    return value
      .toLowerCase()
      .split(" ")
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  };

  // ✅ Auto subject code generator
  const generateSubjectCode = (name) => {
    if (!name) return "";
    const letters = name.replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 3);
    const number = Math.floor(100 + Math.random() * 900);
    return letters + number;
  };

  // ✅ New Subject State
  const [newSubject, setNewSubject] = useState({
    name: "",
    code: "",
    teacherName: "",
  });

  // ✅ Handle change
  const handleChange = (e) => {
    // Get field name and value
    const { name, value } = e.target;

    // Clean and set state
    if (name === "name") {
      const clean = capitalizeWords(allowOnlyText(value));

      setNewSubject({
        ...newSubject,
        name: clean,
        code: generateSubjectCode(clean), // 🔥 auto generate
      });

    } else if (name === "teacherName") {
      setNewSubject({
        ...newSubject,
        teacherName: capitalizeWords(allowOnlyText(value)),
      });

    } else {
      setNewSubject({
        ...newSubject,
        [name]: value,
      });
    }
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${apiUrl}/subjects/register`,
        newSubject,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message);

      // Reset form
      setNewSubject({
        name: "",
        code: "",
        teacherName: "",
      });

    } catch (err) {
      alert(err.response?.data?.message || "Error registering subject");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-blue-50 to-purple-100 p-6">

      <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        {/* Go Back */}
        <button
          onClick={() => navigate("/manage-subjects")}
          className="fixed top-6 left-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-md transition"
        >
          ← Go Back
        </button>

        <h2 className="text-2xl font-semibold text-blue-900 mb-6 text-center">
          Add Subject
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Subject Name */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Subject Name
            </label>
            <input
              name="name"
              value={newSubject.name}
              onChange={handleChange}
              placeholder="Enter Subject Name"
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 
              focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Subject Code */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Subject Code
            </label>
            <input
              name="code"
              value={newSubject.code}
              onChange={handleChange}
              placeholder="Auto generated (editable)"
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 
              focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Teacher Name */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Teacher Name
            </label>
            <input
              name="teacherName"
              value={newSubject.teacherName}
              onChange={handleChange}
              placeholder="Enter Teacher Name"
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 
              focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium shadow-lg transition hover:scale-[1.02]"
          >
            Register Subject
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddSubject;
