import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { JSX } from "react";

export default function ProtectedRoute({
  children,
  allowedRole
}: {
  children: JSX.Element;
  allowedRole: "student" | "mentor" | "admin";
}) {
  const { auth } = useAuth();

  if (!auth.token) {
    return <Navigate to="/login" />;
  }

  if (auth.role !== allowedRole) {
    return <Navigate to={`/${auth.role}`} />;
  }

  return children;
}
