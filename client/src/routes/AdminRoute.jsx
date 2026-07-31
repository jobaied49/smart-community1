import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function AdminRoute({ children }) {
  const { user, userRole, loading } = useAuth();
  if (loading) return <div className="text-center py-20">Loading...</div>;
  return user && userRole === "admin" ? children : <Navigate to="/" replace />;
}