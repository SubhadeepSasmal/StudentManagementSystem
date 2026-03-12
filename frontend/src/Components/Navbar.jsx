import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { logout, role } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="w-full bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* LEFT LOGO / TITLE */}
        <h1 
          className="text-lg md:text-xl font-semibold cursor-pointer"
        >
          Student Management System
        </h1>

        {/* RIGHT BUTTONS */}
        <div className="flex items-center gap-3">

          {/* ROLE BASED DASHBOARD */}
          {role === "teacher" && (
            <button
              onClick={() => navigate("/teacher")}
              className="hidden sm:block px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition"
            >
              Teacher Dashboard
            </button>
          )}

          {role === "student" && (
            <button
              onClick={() => navigate("/student")}
              className="hidden sm:block px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition"
            >
              Student Dashboard
            </button>
          )}

          {/* LOGOUT BUTTON */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-white text-indigo-700 rounded-lg font-medium hover:bg-indigo-50 transition"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;