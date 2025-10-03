import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { signedIn, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 font-bold">
            MH
          </span>
          <div>
            <Link to="/" className="text-lg font-semibold">
              Mom-to-Mom Hub
            </Link>
            <p className="text-xs text-slate-500">
              Share ideas • Find events • Map kid-friendly fun
            </p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/">Feed</Link>
          {signedIn && <Link to="/me">My Profile</Link>}
          <Link to="/u/diana-v">Public Profile</Link>
          {signedIn && <Link to="/account/settings">Settings</Link>}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {signedIn ? (
            <>
              <Link to="/posts/new">New Post</Link>
              <Link to="/account/settings">Settings</Link>
              <Link to="/auth/sign-out">Sign out</Link>
            </>
          ) : (
            <>
              <Link to="/auth/sign-in">Sign in</Link>
              <Link to="/auth/sign-up">Sign up</Link>
            </>
          )}
          : (
          <>
            <Link to="/auth/sign-in">Sign in</Link>
            <Link to="/auth/sign-up">Sign up</Link>
          </>
          )
          <img
            src="https://i.pravatar.cc/100?img=13"
            alt="avatar"
            className="h-9 w-9 rounded-full ring-2 ring-white"
          />
        </div>
      </div>
    </header>
  );
}
