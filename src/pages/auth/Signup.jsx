import React, { useState } from "react";
import { Button, Input, Card } from "../../components/Css.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const nav = useNavigate();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const disabled = !name || !email || !password;

  function onSubmit(e) {
    e.preventDefault();
    signUp({ name, email, password });
    nav("/");
  }

  return (
    <div className="max-w-sm mx-auto p-6">
      <Card className="p-6">
        <h1 className="text-xl font-semibold mb-4">Create account</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
            Sign up
          </Button>
        </form>
        <p className="text-sm text-slate-600 mt-3">
          Already have an account?{" "}
          <Link className="text-rose-600 underline" to="/auth/sign-in">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
