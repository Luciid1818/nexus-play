// src/components/home/GameRow.tsx
import Link from "next/link";
import { GameCard } from "@/components/games/GameCard";

interface GameRowGame {
  slug: string;
  title: string;
  coverImage: string;
  ratingAvg: number;
  releaseDate: Date;
  genres: { genre: { name: string } }[];
}

export function GameRow({
  title,
  eyebrow,
  games,
  viewAllHref,
}: {
  title: string;
  eyebrow: string;
  games: GameRowGame[];
  viewAllHref?: string;
}) {
  if (games.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <div className="flex items-end justify-between mb-7">
        <div>
          <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold flex items-center gap-2 mb-1.5">
            <span className="w-3.5 h-px bg-violet" /> {eyebrow}
          </div>
          <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
        </div>
        {viewAllHref && (
          <Link href={viewAllHref} className="text-xs text-violet hover:text-violet-light transition">
            View all →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {games.map((g) => (
          <GameCard
            key={g.slug}
            slug={g.slug}
            title={g.title}
            coverImage={g.coverImage}
            ratingAvg={g.ratingAvg}
            genreName={g.genres[0]?.genre.name}
            year={new Date(g.releaseDate).getFullYear()}
          />
        ))}
      </div>
    </section>
  );
}
