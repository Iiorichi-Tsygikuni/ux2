import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div />; // or spinner
    if (!user) return <Navigate to="/" replace />;
    return children;
};

export default ProtectedRoute;
