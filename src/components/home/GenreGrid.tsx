// src/components/home/GenreGrid.tsx
import Link from "next/link";

interface GenreItem {
  slug: string;
  name: string;
  icon: string | null;
  _count: { games: number };
}

const COLORS: Record<string, { bg: string; border: string }> = {
  action: { bg: "rgba(239,68,68,.12)", border: "rgba(239,68,68,.22)" },
  rpg: { bg: "rgba(124,92,252,.12)", border: "rgba(124,92,252,.28)" },
  adventure: { bg: "rgba(34,197,94,.1)", border: "rgba(34,197,94,.2)" },
  strategy: { bg: "rgba(14,165,233,.12)", border: "rgba(14,165,233,.22)" },
  horror: { bg: "rgba(249,115,22,.12)", border: "rgba(249,115,22,.22)" },
  indie: { bg: "rgba(34,197,94,.1)", border: "rgba(34,197,94,.2)" },
  puzzle: { bg: "rgba(6,182,212,.1)", border: "rgba(6,182,212,.2)" },
  shooter: { bg: "rgba(245,158,11,.1)", border: "rgba(245,158,11,.18)" },
  simulation: { bg: "rgba(167,139,250,.1)", border: "rgba(167,139,250,.2)" },
  sports: { bg: "rgba(34,197,94,.1)", border: "rgba(34,197,94,.2)" },
};

export function GenreGrid({ genres }: { genres: GenreItem[] }) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <div className="mb-7">
        <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold flex items-center gap-2 mb-1.5">
          <span className="w-3.5 h-px bg-violet" /> Browse By
        </div>
        <h2 className="font-display text-3xl md:text-4xl">Genres</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {genres.map((g) => {
          const c = COLORS[g.slug] ?? COLORS.action;
          return (
            <Link
              key={g.slug}
              href={`/search?genre=${g.slug}`}
              style={{ background: c.bg, borderColor: c.border }}
              className="p-5 rounded-md2 border hover:-translate-y-0.5 transition-transform"
            >
              <div className="text-2xl mb-2.5">{g.icon ?? "🎮"}</div>
              <div className="font-display text-lg tracking-wide">{g.name}</div>
              <div className="text-[10px] text-t3 font-mono mt-1">{g._count.games} titles</div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
