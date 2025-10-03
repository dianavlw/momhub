import React, { useState } from "react";
import EventItem from "../components/EventItem.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { Button, Input } from "../components/Css.jsx";

export default function PrivateProfile() {
  const { user, updateUser } = useAuth();
  const nav = useNavigate();
  const defaultQuery =
    user?.profileMapQuery ||
    (user?.city
      ? `family activities near ${user.city}`
      : "family activities near Brentwood CA");

  const [query, setQuery] = useState(defaultQuery);
  const [mapQuery, setMapQuery] = useState(defaultQuery);

  const mapUrl = (q) =>
    `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-rose-50 text-slate-800">
      <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={user?.photoUrl || "https://i.pravatar.cc/100?img=7"}
              alt={user?.name || "Me"}
              className="h-14 w-14 rounded-2xl ring-2 ring-white"
            />
            <div>
              <h1 className="text-xl font-semibold">
                {user?.name ? `${user.name}'s Profile` : "My Private Profile"}
              </h1>
              <p className="text-xs text-slate-500">
                Only visible to you · Photos, local events, saved items
              </p>
            </div>
          </div>
          <button className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs">
            Edit Settings
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column */}
        <section className="lg:col-span-7 space-y-4">
          {/* Photographs of images I post of crafts or meet ups I had with my friends and kids, 
          Come back to work on upload functionality */}
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold">My Photos</h2>
              <button className="text-xs px-2 py-1 rounded-lg border hover:bg-slate-50">
                + Upload
              </button>
            </div>
            <PhotoGrid
              images={[
                "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1514511542834-2f97f87b6387?q=80&w=800&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1496307653780-42ee777d4833?q=80&w=800&auto=format&fit=crop",
              ]}
            />
          </div>

          {/* This will be pinterest boards I will be using their api to generate */}
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold">My Boards</h2>
              <button className="text-xs px-2 py-1 rounded-lg border hover:bg-slate-50">
                Manage
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <BoardCard
                title="Crafts to Try"
                count={14}
                cover="https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop"
                tags={["Crafts"]}
              />
              <BoardCard
                title="STEM Weekends"
                count={6}
                cover="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop"
                tags={["STEM"]}
              />
            </div>
          </div>
        </section>

        {/* Sidebar */}
        {/* Place holder for events I will gather from city api locations  */}
        <aside className="lg:col-span-5 space-y-4">
          {/* Events + Map card */}
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold">Saved Events Near Me</h2>
              <button
                className="text-xs px-2 py-1 rounded-lg border hover:bg-slate-50"
                onClick={() => nav(`/map?q=${encodeURIComponent(mapQuery)}`)}
              >
                Find More
              </button>
            </div>
            <ul className="space-y-3 text-sm">
              <EventItem
                title="Storytime at Library"
                dt="Today · 4:00 PM"
                loc="Brentwood Public Library"
                link="#"
              />
              <EventItem
                title="Makers Market (Family Day)"
                dt="Fri · 5:30 PM"
                loc="Downtown Square"
                link="#"
              />
              <EventItem
                title="Toddler Music Circle"
                dt="Sat · 11:00 AM"
                loc="Joyful Beats Studio"
                link="#"
              />
            </ul>

            {/* MAP for family Activities to do in area you submitt, come back to make larger for user Friendliness */}
            <div className="mt-3 space-y-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setMapQuery(query);
                }}
                className="flex gap-2"
              >
                <Input
                  className="flex-1"
                  placeholder="Search address, city, or 'family activities near …'"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <Button type="submit">Update Map</Button>
              </form>

              <div className="flex gap-2">
                <Button
                  type="button"
                  className="bg-slate-200 text-slate-800"
                  onClick={() => updateUser({ profileMapQuery: mapQuery })}
                >
                  Save as Default
                </Button>
                {user?.city && (
                  <Button
                    type="button"
                    className="bg-slate-200 text-slate-800"
                    onClick={() => {
                      const q = `family activities near ${user.city}`;
                      setQuery(q);
                      setMapQuery(q);
                    }}
                  >
                    Use My City
                  </Button>
                )}
              </div>

              <iframe
                className="w-full h-40 rounded-xl border"
                loading="lazy"
                src={mapUrl(mapQuery)}
                title="Nearby family activities map"
              />
            </div>
          </div>

          {/* Come back and finish: Saved projects for parents placeholder example for future edits*/}
          <div className="rounded-2xl border bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold mb-3">Saved Projects</h2>
            <ProjectCard
              title="Quiet Time Kit"
              description="Coloring sheets + stickers + timer = 20 min focus."
              linkTitle="Open Board"
              linkUrl="#"
              badge="Routine"
            />
          </div>
        </aside>
      </main>
    </div>
  );
}

/*  components */
function PhotoGrid({ images }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt="My photo"
          className="aspect-square w-full rounded-xl object-cover"
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}

function BoardCard({ title, count, cover, tags }) {
  return (
    <article className="rounded-2xl overflow-hidden border bg-white shadow-sm">
      <div className="aspect-[4/3] w-full bg-gray-100">
        <img
          src={cover}
          alt="Board cover"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="font-medium">{title}</h3>
          <span className="text-xs text-slate-500">{count} ideas</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="text-[11px] px-2 py-1 rounded-full bg-slate-100"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ title, description, linkTitle, linkUrl, badge }) {
  return (
    <article className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-slate-600 mt-1">{description}</p>
        </div>
        {badge && (
          <span className="text-[11px] px-2 py-1 rounded-full bg-rose-100 text-rose-700">
            {badge}
          </span>
        )}
      </div>
      <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-sm text-rose-600 hover:underline"
      >
        {linkTitle} →
      </a>
    </article>
  );
}
