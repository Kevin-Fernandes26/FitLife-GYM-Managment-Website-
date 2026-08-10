import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useMembership } from "./MembershipContext";
import "../styles/MembershipAccess.css";

export default function MembershipRoute({ children, feature = "gym" }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const { loading, membership } = useMembership();
  if (!token) return <Navigate to="/login" replace />;
  if (role === "ADMIN") return <Navigate to="/admin" replace />;
  if (role === "TRAINER") return <Navigate to="/trainer" replace />;
  if (loading) return <main className="membership-denied"><p>Checking membership access…</p></main>;
  const allowed = membership && (feature === "gym" ? membership.gymAccess : feature === "trainer" ? membership.trainerSupport : membership.dietPlan);
  if (allowed) return children;
  const title = feature === "trainer" ? "Trainer Access Required" : feature === "diet" ? "Premium Membership Required" : "Membership Required";
  const message = feature === "trainer" ? "Trainer support is available from the Standard membership onwards." : feature === "diet" ? "This feature is available only with the Premium membership." : "You need an active FitLife membership to access this feature.";
  return <main className="membership-denied"><div><p>FITLIFE ACCESS</p><h1>{title}</h1><span>{message}</span><Link to="/subscriptions">View Membership Plans</Link></div></main>;
}
