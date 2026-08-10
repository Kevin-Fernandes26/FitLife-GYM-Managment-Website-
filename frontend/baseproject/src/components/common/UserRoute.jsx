import React from "react";
import { Navigate } from "react-router-dom";

export default function UserRoute({ children }) {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Admin should go to admin dashboard
  if (role === "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  // Trainer should go to trainer dashboard
  if (role === "TRAINER") {
    return <Navigate to="/trainer" replace />;
  }

  // Normal USER
  return children;
}