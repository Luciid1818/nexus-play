// src/components/home/Hero.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { StarRating } from "@/components/ui/StarRating";

interface HeroGame {
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  ratingAvg: number;
  ratingCount: number;
  developer: { name: string };
  genres: { genre: { name: string } }[];
  releaseDate: Date;
}

export function Hero({ games }: { games: HeroGame[] }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (games.length < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % games.length), 5200);
    return () => clearInterval(t);
  }, [games.length]);

  if (games.length === 0) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center text-t3">
        No featured games yet. Add some via the admin dashboard.
      </section>
    );
  }

  const g = games[idx];
  const year = new Date(g.releaseDate).getFullYear();

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-b from-surface to-bg">
      <div className="absolute inset-0 opacity-[0.07]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={g.coverImage || `https://placehold.co/1200x600/1a1a24/6b6680?text=${encodeURIComponent(g.title)}`}
          alt=""
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = `https://placehold.co/1200x600/1a1a24/6b6680?text=${encodeURIComponent(g.title)}`;
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-bg/10 to-bg" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_260px] gap-12 items-center w-full">
        <div>
          <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold mb-3 flex items-center gap-2">
            <span className="w-4 h-px bg-violet" /> Featured Game
          </div>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-3">{g.title}</h1>
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <span className="badge bg-violet/15 text-violet-light border-violet/30">
              {g.genres[0]?.genre.name ?? "Game"}
            </span>
            <span className="badge bg-white/5 text-t2 border-white/10">{year}</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <StarRating value={g.ratingAvg} size="md" />
            <span className="text-amber font-semibold">{g.ratingAvg.toFixed(1)}</span>
            <span className="text-t3 text-xs">· {g.ratingCount.toLocaleString()} reviews</span>
          </div>
          <p className="text-t2 leading-relaxed max-w-md mb-6">{g.description}</p>
          <p className="text-[11px] font-mono text-t3 mb-6 uppercase tracking-wide">By {g.developer.name}</p>
          <div className="flex gap-3 flex-wrap">
            <Link href={`/games/${g.slug}`} className="px-7 py-3 rounded-lg bg-violet font-semibold text-sm hover:bg-violet-light transition shadow-lg shadow-violet/30">
              View Details
            </Link>
            <Link href="/search" className="px-7 py-3 rounded-lg border border-white/10 font-semibold text-sm text-t2 hover:text-t1 hover:border-violet/40 transition">
              Browse All Games
            </Link>
          </div>
          <div className="flex gap-2 mt-6">
            {games.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-0.5 rounded-full transition-all ${i === idx ? "w-8 bg-violet" : "w-5 bg-white/15"}`}
                aria-label={`Show featured game ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="hidden md:block relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={g.coverImage} alt={g.title} className="w-full aspect-[3/4] object-cover" />
        </div>
      </div>
    </section>
  );
}
