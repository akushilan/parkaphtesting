import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }) {
    const { authenticated, loading } = useAuth();

    if (loading) return null;

    return authenticated? children : <Navigate to="/login" replace />;
}