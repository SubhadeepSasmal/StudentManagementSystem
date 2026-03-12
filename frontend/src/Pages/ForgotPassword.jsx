import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  // State
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/forgot-password`,
        { email }
      );

      setMsg(res.data.message || "✅ OTP sent to your email!");
      localStorage.setItem("resetEmail", email);

      setTimeout(() => {
        navigate("/verify-otp");
      }, 1200);

    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Email not found!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://www.brandsynario.com/wp-content/uploads/2022/06/images.jpeg')] bg-cover bg-center">
      <div className="w-full h-full bg-black/40 flex items-center justify-center">

        <div className="w-full max-w-md px-6">
          <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl p-8 border border-white/20">

            <h2 className="text-2xl font-bold text-center text-white mb-6 tracking-wide">
              Forgot Password
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-800/80 text-white border border-gray-600 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400 transition"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>

            {msg && (
              <p className={`mt-4 text-center text-sm font-medium 
                ${msg.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                {msg}
              </p>
            )}

            <p className="mt-6 text-center text-gray-300 text-sm">
              Remember password?{" "}
              <span
                className="text-purple-400 hover:underline cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;
