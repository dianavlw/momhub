import React from 'react'
import { Link, useParams } from 'react-router-dom'

export default function PublicProfile() {
  const { handle = 'diana-v' } = useParams()
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50 text-slate-800">
      <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/100?img=7" alt="Profile" className="h-14 w-14 rounded-2xl ring-2 ring-white"/>
            <div>
              <h1 className="text-xl font-semibold">{handle.replace('-', ' ')}</h1>
              <p className="text-xs text-slate-500">Public profile · Boards & projects only</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-1 rounded-full bg-rose-100 text-rose-700">DIY Crafter</span>
            <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">STEM Mom</span>
            <span className="px-2 py-1 rounded-full bg-sky-100 text-sky-700">Sensory Play</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <h2 className="text-sm font-semibold">Boards</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <BoardCard title="Crafts for Toddlers" count={12} cover="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop" tags={["Crafts","3–5"]}/>
            <BoardCard title="STEM Play" count={8} cover="https://images.unsplash.com/photo-1581291519195-ef11498d1cf5?q=80&w=800&auto=format&fit=crop" tags={["STEM","6–9"]}/>
            <BoardCard title="Holiday Fun" count={5} cover="https://images.unsplash.com/photo-1607977022262-3f1d9d0eae98?q=80&w=800&auto=format&fit=crop" tags={["Holiday","All Ages"]}/>
            <BoardCard title="Mess-Free Activities" count={9} cover="https://images.unsplash.com/photo-1544776193-352d25ca82cd?q=80&w=800&auto=format&fit=crop" tags={["Indoor","Sensory"]}/>
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-semibold">Projects Shared</h2>
          <ProjectCard
            title="Mess-Free Painting"
            description="Tape, contact paper, washable paint — zero cleanup fun."
            linkTitle="Pinterest Pin"
            linkUrl="#"
            badge="Craft"
          />
          <ProjectCard
            title="Sensory Pasta Bin"
            description="Dry pasta + scoops. Add colored pasta for sorting."
            linkTitle="Amazon Materials List"
            linkUrl="#"
            badge="Sensory"
          />
          <div className="text-xs text-slate-500">Want to manage your profile? <Link className="text-rose-600 underline" to="/me">Go to private profile</Link></div>
        </aside>
      </main>
    </div>
  )
}

function BoardCard({ title, count, cover, tags }) {
  return (
    <article className="rounded-2xl overflow-hidden border bg-white shadow-sm">
      <div className="aspect-[4/3] w-full bg-gray-100">
        <img src={cover} alt="Board cover" className="w-full h-full object-cover" loading="lazy" decoding="async"/>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="font-medium">{title}</h3>
          <span className="text-xs text-slate-500">{count} ideas</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="text-[11px] px-2 py-1 rounded-full bg-slate-100">#{t}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ title, description, linkTitle, linkUrl, badge }) {
  return (
    <article className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-slate-600 mt-1">{description}</p>
        </div>
        {badge && <span className="text-[11px] px-2 py-1 rounded-full bg-rose-100 text-rose-700">{badge}</span>}
      </div>
      <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-rose-600 hover:underline">{linkTitle} →</a>
    </article>
  )
}
