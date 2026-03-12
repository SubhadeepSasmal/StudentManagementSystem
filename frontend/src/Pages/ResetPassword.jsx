import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/resetPassword`,
        { email, password }
      );

      setMsg(res.data.message || "✅ Password changed successfully!");
      localStorage.removeItem("resetEmail");

      setTimeout(() => navigate("/"), 1200);

    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Something went wrong!");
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
              Reset Password
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* 🔐 Password Input with Show/Hide */}
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-800/80 text-white border border-gray-600 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400 transition"
                />
                <span
                  onClick={() => setShow(!show)}
                  className="absolute right-4 top-3 text-gray-400 cursor-pointer hover:text-white"
                >
                  {show ? "Hide" : "Show"}
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>

            {msg && (
              <p className={`mt-4 text-center text-sm font-medium 
                ${msg.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                {msg}
              </p>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ResetPassword;
