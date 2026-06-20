// src/app/mobile-games/page.tsx
import { getMobileGames } from "@/lib/actions/games";
import { GameCard } from "@/components/games/GameCard";
import Link from "next/link";

export const metadata = {
  title: "Mobile Games — NexusPlay",
  description: "Discover the best mobile games for your phone and tablet.",
};

export default async function MobileGamesPage() {
  const mobileGames = await getMobileGames(50);

  return (
    <div className="max-w-6xl mx-auto px-6 py-6">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-t2 hover:text-t1 px-3 py-1.5 rounded-md hover:bg-surface transition mb-7">
        ← Back to Home
      </Link>

      <div className="mb-9">
        <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold flex items-center gap-2 mb-2">
          <span className="w-3.5 h-px bg-violet" /> Popular Mobile Games
        </div>
        <h1 className="font-display text-4xl md:text-5xl mb-3">Mobile Games</h1>
        <p className="text-t2 max-w-2xl">
          Explore a curated collection of the best mobile games available on iOS and Android. From casual puzzles to intense multiplayer battles, find your next favorite game.
        </p>
      </div>

      {mobileGames.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-t3 text-center">No mobile games found yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {mobileGames.map((g) => (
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
      )}
    </div>
  );
}
