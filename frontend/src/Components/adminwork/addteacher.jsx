import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const apiurl = import.meta.env.VITE_API_URL;

const AddTeacher = () => {
  const navigate = useNavigate();

  // Allow only letters, spaces, comma
  const allowOnlyText = (value) => {
    return value.replace(/[^A-Za-z,\s]/g, "");
  };



  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    subject: ""
  });

  // Show password state
  const [showPassword, setShowPassword] = useState(false);

  // Capitalize the first letter of each field
  const capitalizeWords = (value) => {
    return value
      .toLowerCase()
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };


  const addTeacher = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${apiurl}/auth/register`, {
        ...form,
        role: "teacher",
      });

      alert("Teacher Registered");
      setForm({ name: "", email: "", password: "", subject: "" });
    } catch (error) {
      console.error("Error adding teacher:", error);
      alert("Failed to register teacher");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 px-4 py-10">

      {/* 🔹 Fixed Back Button */}
      <button
        onClick={() => navigate("/manage-teachers")}
        className="fixed top-6 left-6 bg-white/10 backdrop-blur-lg 
        text-white px-4 py-2 rounded-lg shadow-lg 
        hover:bg-white/20 transition z-50"
      >
        ← Go Back
      </button>

      {/* 🔹 Centered Container */}
      <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-xl 
        rounded-2xl shadow-2xl p-6 sm:p-8">

        <h2 className="text-center text-2xl sm:text-3xl font-semibold mb-6
        bg-linear-to-r from-purple-400 to-indigo-500
        bg-clip-text text-transparent">
          Add Teacher
        </h2>

        <form onSubmit={addTeacher} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm text-gray-200 mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: capitalizeWords(allowOnlyText(e.target.value)) })
              }
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-600 
              bg-gray-700 text-white placeholder-gray-300
              focus:outline-none focus:border-blue-400 
              focus:ring-2 focus:ring-blue-400/40 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-200 mb-1">Email</label>
            <input
              type="text"
              placeholder="Enter email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-600 
              bg-gray-700 text-white placeholder-gray-300
              focus:outline-none focus:border-blue-400 
              focus:ring-2 focus:ring-blue-400/40 transition"
            />
          </div>

          {/* Password with toggle */}
          <div className="relative">
            <label className="block text-sm text-gray-200 mb-1">Password</label>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => {
                const value = e.target.value;
                setForm({ ...form, password: value });
              }}
              required
              className={`w-full px-4 py-3 pr-12 rounded-xl border
      bg-gray-700 text-white placeholder-gray-300
      focus:outline-none focus:border-blue-400
      focus:ring-2 focus:ring-blue-400/40 transition`}
            />

            {/* Toggle icon */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-10 cursor-pointer 
    text-gray-300 hover:text-white"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>


          {/* Subject */}
          <div>
            <label className="block text-sm text-gray-200 mb-1">Subjects (comma separated)</label>
            <input
              type="text"
              placeholder="Enter subjects"
              value={form.subject}
              onChange={(e) =>
                setForm({ ...form, subject: capitalizeWords(allowOnlyText(e.target.value)) })
              }
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-600 
              bg-gray-700 text-white placeholder-gray-300
              focus:outline-none focus:border-blue-400 
              focus:ring-2 focus:ring-blue-400/40 transition"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full text-white font-medium
            bg-linear-to-r from-purple-600 to-indigo-700
            hover:from-purple-500 hover:to-indigo-800
            hover:-translate-y-1 transition shadow-lg"
          >
            Register Teacher
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTeacher;
