import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, Input, Card } from "../components/Css.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function MapExplore() {
  const { user, updateUser } = useAuth();
  const [params, setParams] = useSearchParams();
  const qParam = params.get("q");

  const initial = useMemo(
    () =>
      qParam ||
      user?.profileMapQuery ||
      (user?.city
        ? `family activities near ${user.city}`
        : "family activities near Brentwood CA"),
    [qParam, user]
  );

  const [query, setQuery] = useState(initial);
  const [mapQuery, setMapQuery] = useState(initial);

  useEffect(() => {
    setQuery(initial);
    setMapQuery(initial);
  }, [initial]);

  const mapUrl = (q) =>
    `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

  return (
    <div className="mx-auto max-w-6xl p-4 space-y-4">
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            className="flex-1"
            placeholder="Search address, city, or ‘family activities near …’"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button
            onClick={() => {
              setMapQuery(query);
              setParams({ q: query });
            }}
          >
            Search
          </Button>
          <Button
            className="bg-slate-200 text-slate-800"
            onClick={() => updateUser({ profileMapQuery: mapQuery })}
          >
            Save as Default
          </Button>
          {user?.city && (
            <Button
              className="bg-slate-200 text-slate-800"
              onClick={() => {
                const v = `family activities near ${user.city}`;
                setQuery(v);
                setMapQuery(v);
                setParams({ q: v });
              }}
            >
              Use My City
            </Button>
          )}
        </div>

        {/* Optional quick filters */}
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {[
            "Free",
            "Crafts",
            "STEM",
            "Outdoor",
            "Indoor",
            "0-2",
            "3-5",
            "6-8",
            "9-12",
          ].map((t) => (
            <button
              key={t}
              className="px-2 py-1 rounded-full border hover:bg-slate-50"
              onClick={() => {
                const next = `${query} ${t}`;
                setQuery(next);
                setMapQuery(next);
                setParams({ q: next });
              }}
            >
              #{t}
            </button>
          ))}
        </div>
      </Card>

      <div className="rounded-2xl border overflow-hidden">
        <iframe
          className="w-full aspect-video"
          loading="lazy"
          src={mapUrl(mapQuery)}
          title="Family activities map"
        />
      </div>
    </div>
  );
}
