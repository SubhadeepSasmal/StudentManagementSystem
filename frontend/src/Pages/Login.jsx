import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

const apiurl = import.meta.env.VITE_API_URL;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${apiurl}/auth/login`, { email, password });
      const { token, role } = res.data;
      login(token, role);

      if (role === "student") navigate("/student");
      else if (role === "teacher") navigate("/teacher");
      else navigate("/admin");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid Credentials");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://www.brandsynario.com/wp-content/uploads/2022/06/images.jpeg')",
      }}
    >
      {/* Glass Container */}
      <div className="w-full max-w-6xl bg-white/10 backdrop-blur-xs rounded-2xl shadow-2xl p-6 lg:p-10 flex flex-col lg:flex-row items-center gap-10">

        {/* 🔹 Left Side (Image + Welcome) */}
        <div className="flex-1 flex flex-col items-center text-center lg:text-left">
          <img
            src="https://www.sinnovate.in/assets/images/choose-img.png"
            className="w-64 sm:w-72 lg:w-96 object-contain"
          />
        </div>

        {/* 🔹 Right Side Form */}
        <div className="flex-1 w-full max-w-md">

          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-xl hover:scale-[1.02] transition">

            <h2 className="text-center text-2xl font-semibold mb-6 
              bg-linear-to-r from-purple-500 to-indigo-600 
              bg-clip-text text-transparent">
              Login
            </h2>

            {/* Email */}
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-xl border border-gray-600 
              bg-gray-700 text-white placeholder-gray-300
              focus:outline-none focus:border-blue-400 
              focus:ring-2 focus:ring-blue-400/40 transition"
            />

            {/* Password */}
            <div className="relative mt-4">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-3 rounded-xl border border-gray-600 
                bg-gray-700 text-white placeholder-gray-300 pr-12
                focus:outline-none focus:border-blue-400 
                focus:ring-2 focus:ring-blue-400/40 transition"
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 
                cursor-pointer text-gray-300 hover:text-white"
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            {/* Forgot */}
            <div className="mt-4 text-sm text-right">
              <Link
                to="/forgot-password"
                className="text-blue-300 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Button */}
            <button
              onClick={handleLogin}
              className="w-full mt-6 py-3 rounded-full text-white font-medium
              bg-linear-to-r from-purple-600 to-indigo-700
              hover:from-purple-400 hover:to-indigo-800
              hover:-translate-y-1 transition shadow-lg"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
