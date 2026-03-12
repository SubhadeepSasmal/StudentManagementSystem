import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {
  const { token, role, loading } = useContext(AuthContext);

  // ⏳ Wait until auth is checked
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600 text-lg font-medium">
          Checking authentication...
        </p>
      </div>
    );
  }

  // ❌ Not logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // ❌ Role not allowed
  if (allowedRoles && !allowedRoles.includes(role)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 gap-4">
        <h2 className="text-2xl font-bold text-red-600">
          Access Denied
        </h2>
        <p className="text-slate-600">
          You don’t have permission to view this page.
        </p>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;