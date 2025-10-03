import React from "react";

/**
 * This file holds reusable styled components.
 * Instead of repeating Tailwind classes everywhere,
 * you can use these components like <Button> or <Card>.
 */

// Reusable Button
export function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-xl bg-slate-900 text-white text-sm shadow hover:shadow-md ${className}`}
    >
      {children}
    </button>
  );
}

// Reusable Card
export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

// Input field
export function Input({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-rose-400 outline-none ${className}`}
    />
  );
}

// Textarea
export function Textarea({ className = "", ...props }) {
  return (
    <textarea
      {...props}
      className={`w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-rose-400 outline-none ${className}`}
    />
  );
}
