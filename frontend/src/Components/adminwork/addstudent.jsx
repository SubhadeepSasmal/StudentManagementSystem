import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

// API URL
const apiurl = import.meta.env.VITE_API_URL;

// Add Student Component
const AddStudent = () => {

  // Navigation
  const navigate = useNavigate();

  // Allow only letters, spaces, comma
  const allowOnlyText = (value) => {
    return value.replace(/[^A-Za-z,\s]/g, "");
  };


  // Class options
  const classes = [
    "I", "II", "III", "IV", "V", "VI",
    "VII", "VIII", "IX", "X", "XI", "XII"
  ];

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

  // Form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    registrationNo: "",
    class: "",
    year: "",
    subject: ""
  });

  // Add Student method
  const addStudent = async (e) => {
    // Prevent default form submission
    e.preventDefault();

    // Send API request
    try {
      // Make API call to register student
      await axios.post(`${apiurl}/auth/register`, {
        name: form.name,
        email: form.email,
        password: form.password,
        registrationNo: form.registrationNo,
        class: form.class,
        year: form.year,
        role: "student",
        subjectname: form.subject.split(",").map((s) => s.trim())
      });

      // Handle successful registration
      alert("Student Registered");

      // Reset form
      setForm({
        name: "",
        email: "",
        password: "",
        registrationNo: "",
        class: "",
        year: "",
        subject: ""
      });

      // Navigate to manage students page
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Failed to register student");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-blue-50 to-purple-100 p-6 relative">

      {/* Back Button */}
      <button
        onClick={() => navigate("/manage-students")}
        className="fixed top-6 left-6 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-md transition"
      >
        ← Go Back
      </button>

      {/* Glass Form Card */}
      <div className="max-w-2xl mx-auto bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 mt-16">

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-900 mb-8 text-center">
          Add New Student
        </h2>

        {/* Form */}
        <form onSubmit={addStudent} className="space-y-5">

          {/* Full Name */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: capitalizeWords(allowOnlyText(e.target.value)) })
              }
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* ✅ Password with icon inside input */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">Password</label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => {
                  const value = e.target.value;
                  setForm({ ...form, password: value });
                }}
                required
                className={`w-full px-4 py-2 pr-12 rounded-xl border 
                  focus:outline-none focus:ring-2 focus:ring-blue-400 transition`}
              />

              {/* Icon inside input */}
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-blue-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Registration No */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">Registration No</label>
            <input
              value={form.registrationNo}
              onChange={(e) =>
                setForm({ ...form, registrationNo: e.target.value })
              }
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Class */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">Class</label>

            <select
              value={form.class}
              onChange={(e) =>
                setForm({ ...form, class: e.target.value })
              }
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            >
              <option value="">Select Class</option>

              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>


          {/* Year */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">Year</label>

            <select
              value={form.year}
              onChange={(e) =>
                setForm({ ...form, year: e.target.value })
              }
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            >
              <option value="">Select Year</option>

              {Array.from({ length: 50 }, (_, i) => {
                const year = new Date().getFullYear() - i;
                return (
                  <option key={year} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
          </div>


          {/* Subjects */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-blue-900">
              Subjects (comma separated)
            </label>
            <input
              value={form.subject}
              onChange={(e) =>
                setForm({ ...form, subject: capitalizeWords(allowOnlyText(e.target.value)) })
              }
              required
              className="px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-full font-medium shadow-lg transition hover:scale-[1.02]"
          >
            Register Student
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddStudent;