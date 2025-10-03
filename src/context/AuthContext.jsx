import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id/email, name, photoUrl, city, bio, ... }
  const [signedIn, setSignedIn] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem("mh_user");
    if (raw) {
      const u = JSON.parse(raw);
      setUser(u);
      setSignedIn(true);
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (user) localStorage.setItem("mh_user", JSON.stringify(user));
    else localStorage.removeItem("mh_user");
  }, [user]);

  function signIn({ email, password }) {
    // demo: create a simple user; real app would fetch from backend
    setUser((prev) => ({
      id: email,
      email,
      name: prev?.name || email.split("@")[0],
      photoUrl: prev?.photoUrl || "",
      city: prev?.city || "",
      bio: prev?.bio || "",
    }));
    setSignedIn(true);
  }

  function signUp({ name, email, password }) {
    setUser({ id: email, email, name, photoUrl: "", city: "", bio: "" });
    setSignedIn(true);
  }

  function signOut() {
    setUser(null);
    setSignedIn(false);
  }

  // NEW: update partial fields of the user
  function updateUser(patch) {
    setUser((u) => ({ ...(u || {}), ...patch }));
  }

  return (
    <AuthContext.Provider
      value={{ user, signedIn, signIn, signUp, signOut, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
