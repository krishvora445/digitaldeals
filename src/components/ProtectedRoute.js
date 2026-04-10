import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // Not logged in
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Role check (e.g., admin-only routes)
  if (role && userInfo?.role !== role) {
    return <Navigate to="/home" />;
  }

  return children;
}

export default ProtectedRoute;
