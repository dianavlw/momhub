import React from "react";

export default function EventItem({ title, dt, loc, link }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-0.5 h-8 w-8 rounded-xl bg-sky-100 text-sky-700 inline-flex items-center justify-center">
        📍
      </div>
      <div>
        <a href={link} className="font-medium hover:underline">
          {title}
        </a>
        <div className="text-slate-500 text-sm">{dt}</div>
        <div className="text-slate-500 text-sm">{loc}</div>
      </div>
    </li>
  );
}
