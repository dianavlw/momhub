import React from "react";

export default function PostCard({ user, time, text, linkPreview, tagList }) {
  return (
    <article className="rounded-2xl border bg-white p-4 shadow-sm">
      {/* Header with avatar + name */}
      <header className="flex items-center gap-3 mb-3">
        <img
          src={user?.avatar || "https://i.pravatar.cc/100?img=1"}
          alt=""
          className="h-10 w-10 rounded-full"
        />
        <div>
          <div className="text-sm font-semibold">
            {user?.name || "Anonymous"}
          </div>
          <div className="text-xs text-slate-500">{time} · Brentwood, CA</div>
        </div>
      </header>

      {/* Post text */}
      <p className="text-sm mb-3 whitespace-pre-wrap">{text}</p>

      {/* Link preview (optional) */}
      {linkPreview && (
        <div className="overflow-hidden rounded-xl border">
          {linkPreview.type === "pinterest" ? (
            <div className="bg-white p-4">
              <div className="text-xs uppercase tracking-wide text-rose-500 mb-1">
                Pinterest Pin
              </div>
              <a
                href={linkPreview.url}
                className="block rounded-xl overflow-hidden"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={
                    linkPreview.imageUrl ||
                    "https://via.placeholder.com/600x800?text=Pinterest+Preview"
                  }
                  alt={linkPreview.title}
                  className="w-full"
                />
              </a>
              <a
                href={linkPreview.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-rose-600 hover:underline break-words mt-2 inline-block"
              >
                {linkPreview.title}
              </a>
            </div>
          ) : linkPreview.type === "amazon" ? (
            <div className="bg-amber-50/60 p-4 flex gap-4 items-start">
              <img
                src={
                  linkPreview.imageUrl ||
                  "https://via.placeholder.com/120?text=Amazon"
                }
                alt="Product"
                className="h-24 w-24 rounded-lg object-cover border"
              />
              <div className="flex-1">
                <div className="text-xs uppercase tracking-wide text-amber-700 mb-1">
                  Amazon Find
                </div>
                <a
                  href={linkPreview.url}
                  className="text-sm font-semibold hover:underline break-words"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {linkPreview.title}
                </a>
                {linkPreview.price && (
                  <div className="text-sm text-emerald-700 mt-1">
                    {linkPreview.price}
                  </div>
                )}
                <div className="mt-2">
                  <a
                    href={linkPreview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-black text-white text-xs px-3 py-2"
                  >
                    View on Amazon →
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 p-4">
              <div className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                {linkPreview.type}
              </div>
              <a
                href={linkPreview.url}
                className="block text-sm font-medium text-rose-600 hover:underline break-words"
                target="_blank"
                rel="noopener noreferrer"
              >
                {linkPreview.title}
              </a>
              <p className="text-xs text-slate-500 mt-1 break-all">
                {linkPreview.url}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tags */}
      {Array.isArray(tagList) && tagList.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tagList.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded-full bg-slate-100"
            >
              #{t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
