import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const VerifyOTP = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [msg, setMsg] = useState("");
  const [timer, setTimer] = useState(60);
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef([]);
  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail");

  // ⏳ Timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // ✅ Handle OTP input
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // auto focus next box
    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  // ✅ Backspace focus
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  // ✅ Verify OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    const finalOtp = otp.join("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/verify-otp`,
        { email, otp: finalOtp }
      );

      setMsg(res.data.message || "✅ OTP Verified!");
      setTimeout(() => navigate("/reset-password"), 1200);

    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Invalid OTP!");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Resend OTP
  const handleResend = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/resend-otp`,
        { email }
      );

      setMsg(res.data.message || "📩 New OTP sent!");
      setTimer(60);
      setOtp(["", "", "", "", "", ""]);
      inputsRef.current[0].focus();

    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Failed to resend OTP!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://www.brandsynario.com/wp-content/uploads/2022/06/images.jpeg')] bg-cover bg-center">
      <div className="w-full h-full bg-black/40 flex items-center justify-center">

        <div className="w-full max-w-md px-6">
          <div className="backdrop-blur-xl bg-white/10 rounded-2xl shadow-2xl p-8 border border-white/20">

            <h2 className="text-2xl font-bold text-center text-white mb-6 tracking-wide">
              Verify OTP
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* 🔢 OTP Boxes */}
              <div className="flex justify-center gap-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputsRef.current[index] = el)}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-12 h-12 text-center text-xl font-bold rounded-lg bg-gray-800/80 text-white border border-gray-600 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400 transition"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>

            {/* ✅ Resend OTP */}
            <p className="mt-4 text-center text-gray-300 text-sm">
              Didn’t get OTP?
              {timer > 0 ? (
                <span className="ml-2 text-gray-400">
                  Resend in {timer}s
                </span>
              ) : (
                <span
                  className="ml-2 text-purple-400 font-semibold cursor-pointer hover:underline"
                  onClick={handleResend}
                >
                  Resend OTP
                </span>
              )}
            </p>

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

export default VerifyOTP;
