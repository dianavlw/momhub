import React from "react";
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import HomeContent from "./pages/HomeContent.jsx";
import PublicProfile from "./pages/PublicProfile.jsx";
import PrivateProfile from "./pages/PrivateProfile.jsx";
import AccountSettings from "./pages/account/AccountSettings.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import MapExplore from "./pages/MapExplore.jsx";
import SignIn from "./pages/auth/SignIn.jsx";
import SignUp from "./pages/auth/SignUp.jsx";
import SignOut from "./pages/auth/SignOut.jsx";
import NewPost from "./pages/posts/NewPost.jsx";
import PostDetail from "./pages/posts/PostDetail.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { PostsProvider } from "./context/PostsContext.jsx";

function Layout() {
  const { signedIn } = useAuth();
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-sky-50 text-slate-800">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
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
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/">Feed</Link>
            <Link to="/me">My Profile</Link>
            <Link to="/u/diana-v">Public Profile</Link>
            {signedIn ? (
              <>
                <Link to="/posts/new">New Post</Link>
                <Link to="/auth/sign-out">Sign out</Link>
              </>
            ) : (
              <>
                <Link to="/auth/sign-in">Sign in</Link>
                <Link to="/auth/sign-up">Sign up</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PostsProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomeContent />} />
              <Route path="u/:handle" element={<PublicProfile />} />
              <Route path="me" element={<PrivateProfile />} />
              <Route path="account/settings" element={<AccountSettings />} />
              <Route path="map" element={<MapExplore />} />
              {/* Auth */}
              <Route path="auth/sign-in" element={<SignIn />} />
              <Route path="auth/sign-up" element={<SignUp />} />
              <Route path="auth/sign-out" element={<SignOut />} />
              {/* Posts */}
              <Route path="posts/new" element={<NewPost />} />
              <Route path="posts/:id" element={<PostDetail />} />
              <Route path="*" element={<div className="p-6">Not Found</div>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </PostsProvider>
    </AuthProvider>
  );
}
