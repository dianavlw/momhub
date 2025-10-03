import React from "react";
import PostCard from "../components/PostCard";
import EventItem from "../components/EventItem";
import { usePosts } from "../context/PostsContext.jsx";
import { Link } from "react-router-dom";

export default function HomeContent() {
  const { posts } = usePosts();
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column - Example Posts */}
      <section className="lg:col-span-8 space-y-4">
        <h2 className="text-lg font-semibold">Community Feed</h2>

        <PostCard
          user={{ name: "Diana V.", avatar: "https://i.pravatar.cc/100?img=5" }}
          time="2h ago"
          text="Easy sensory bin idea: dry pasta + measuring cups. Kept my 2-year-old busy for 30 minutes!"
          tagList={["Sensory", "Indoor", "Budget"]}
        />

        <PostCard
          user={{
            name: "Mom of 3",
            avatar: "https://i.pravatar.cc/100?img=12",
          }}
          time="1d ago"
          text="STEM weekend project: baking soda + vinegar rockets 🚀. Fun AND educational!"
          linkPreview={{
            type: "pinterest",
            url: "https://www.pinterest.com/pin/123456/",
            title: "DIY Rocket Science Experiment",
            imageUrl:
              "https://images.unsplash.com/photo-1581090700227-4c4b2b52a9a2?q=80&w=800&auto=format&fit=crop",
          }}
          tagList={["STEM", "Fun", "Science"]}
        />

        <PostCard
          user={{
            name: "CraftyMama",
            avatar: "https://i.pravatar.cc/100?img=20",
          }}
          time="3d ago"
          text="I found these cool reusable sticker books on Amazon—great for quiet time."
          linkPreview={{
            type: "amazon",
            url: "https://www.amazon.com/dp/example",
            title: "Melissa & Doug Reusable Sticker Pads",
            price: "$9.99",
            imageUrl:
              "https://images.unsplash.com/photo-1581091215364-5dcbf6f7a2b5?q=80&w=800&auto=format&fit=crop",
          }}
          tagList={["Crafts", "Quiet Time"]}
        />

        <h2 className="text-2xl font-semibold">Home Feed</h2>
        <div className="space-y-3">
          {posts.length === 0 && (
            <div className="text-slate-500">
              No posts yet — try{" "}
              <Link className="text-rose-600 underline" to="/posts/new">
                creating one
              </Link>
              .
            </div>
          )}
          {posts.map((p) => (
            <Link
              key={p.id}
              to={`/posts/${p.id}`}
              className="block rounded-xl border bg-white p-4 hover:bg-rose-50"
            >
              <div className="text-sm text-slate-500">
                {new Date(p.createdAt).toLocaleString()}
              </div>
              <div className="font-medium mt-1">{p.user?.name}</div>
              <div className="text-slate-800 mt-1 line-clamp-2">{p.text}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Right Column - Upcoming Events */}
      <aside className="lg:col-span-4 space-y-4">
        <h2 className="text-lg font-semibold">Upcoming Events</h2>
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
      </aside>
    </main>
  );
}
