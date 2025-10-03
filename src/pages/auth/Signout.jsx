import React, { useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function SignOut() {
  const { signOut } = useAuth();
  const nav = useNavigate();
  useEffect(() => {
    signOut();
    nav("/"); // go home after sign out
  }, []);
  return <div className="p-6">Signing out…</div>;
}
