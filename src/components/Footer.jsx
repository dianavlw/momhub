import React from "react";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-10 pt-4 text-xs text-slate-500">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Mom-to-Mom Hub · Built with React + Vite
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-rose-600">
            Community Guidelines
          </a>
          <a href="#" className="hover:text-rose-600">
            Privacy
          </a>
          <a href="#" className="hover:text-rose-600">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
