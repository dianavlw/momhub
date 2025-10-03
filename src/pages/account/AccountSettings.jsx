import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { Navigate } from "react-router-dom";
import { Button, Input, Textarea, Card } from "../../components/Css.jsx";

export default function AccountSettings() {
  const { user, signedIn, updateUser } = useAuth();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setCity(user.city || "");
      setPhotoUrl(user.photoUrl || "");
      setBio(user.bio || "");
    }
  }, [user]);

  if (!signedIn) return <Navigate to="/auth/sign-in" replace />;

  function onSubmit(e) {
    e.preventDefault();
    updateUser({ name, city, photoUrl, bio });
    // Optional: show a tiny toast or message
    alert("Profile updated");
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <Card className="p-6 space-y-4">
        <h1 className="text-xl font-semibold">Account Settings</h1>

        <div className="flex items-center gap-4">
          <img
            src={photoUrl || "https://i.pravatar.cc/100?img=13"}
            alt="Avatar"
            className="h-16 w-16 rounded-2xl border object-cover"
          />
          <Input
            placeholder="Photo URL"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            placeholder="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Textarea
            rows={5}
            placeholder="Short bio (optional)"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <div className="flex gap-2">
            <Button type="submit">Save changes</Button>
            <Button
              type="button"
              className="bg-slate-200 text-slate-800"
              onClick={() => {
                setName(user?.name || "");
                setCity(user?.city || "");
                setPhotoUrl(user?.photoUrl || "");
                setBio(user?.bio || "");
              }}
            >
              Reset
            </Button>
          </div>
        </form>

        <div className="text-xs text-slate-500">
          Email (read-only): <span className="font-medium">{user?.email}</span>
        </div>
      </Card>
    </div>
  );
}
