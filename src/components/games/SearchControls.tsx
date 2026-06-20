// src/components/games/SearchControls.tsx
"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, useTransition } from "react";

interface GenreOpt { slug: string; name: string }
interface PlatformOpt { slug: string; name: string }

export function SearchControls({
  genres,
  platforms,
}: {
  genres: GenreOpt[];
  platforms: PlatformOpt[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [, startTransition] = useTransition();

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    startTransition(() => router.push(`${pathname}?${next.toString()}`));
  };

  const activeGenre = params.get("genre") ?? "";
  const activePlatform = params.get("platform") ?? "";
  const activeSort = params.get("sort") ?? "rating";

  return (
    <div className="mb-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          update("q", query || null);
        }}
        className="relative mb-3.5"
      >
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-t3 text-sm">🔍</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, genre, developer, or tag…"
          className="w-full pl-9 pr-3.5 py-2.5 bg-surface border border-white/10 rounded-md2 text-sm outline-none focus:border-violet/40 focus:bg-panel"
        />
      </form>

      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={() => update("genre", null)}
          className={`text-[11px] font-medium px-3.5 py-1.5 rounded-full border transition ${
            !activeGenre ? "bg-violet/15 border-violet/40 text-violet-light" : "border-white/10 text-t2 hover:text-t1"
          }`}
        >
          All Genres
        </button>
        {genres.map((g) => (
          <button
            key={g.slug}
            onClick={() => update("genre", g.slug)}
            className={`text-[11px] font-medium px-3.5 py-1.5 rounded-full border transition ${
              activeGenre === g.slug ? "bg-violet/15 border-violet/40 text-violet-light" : "border-white/10 text-t2 hover:text-t1"
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 items-center text-xs text-t2">
        <span className="text-t3">Platform:</span>
        <select
          value={activePlatform}
          onChange={(e) => update("platform", e.target.value || null)}
          className="bg-surface border border-white/10 rounded-sm2 px-2.5 py-1.5 outline-none"
        >
          <option value="">All</option>
          {platforms.map((p) => (
            <option key={p.slug} value={p.slug}>{p.name}</option>
          ))}
        </select>

        <span className="text-t3 ml-2">Sort:</span>
        <select
          value={activeSort}
          onChange={(e) => update("sort", e.target.value)}
          className="bg-surface border border-white/10 rounded-sm2 px-2.5 py-1.5 outline-none"
        >
          <option value="rating">Top Rated</option>
          <option value="newest">Newest</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
    </div>
  );
}
