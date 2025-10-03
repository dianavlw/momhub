import React, { useState } from "react";
import { Button, Input, Card } from "../../components/Css.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function SignIn() {
  const nav = useNavigate();
  const { user, signedIn, signIn, signOut } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const disabled = !email || !password;

  function onSubmit(e) {
    e.preventDefault();
    signIn({ email, password });
    nav("/");
  }

  return (
    <div className="max-w-sm mx-auto p-6">
      <Card className="p-6">
        <h1 className="text-xl font-semibold mb-4">Sign in</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" disabled={disabled}>
            Sign in
          </Button>
        </form>
        <p className="text-sm text-slate-600 mt-3">
          No account?{" "}
          <Link className="text-rose-600 underline" to="/auth/sign-up">
            Sign up
          </Link>
        </p>
      </Card>
    </div>
  );
}
