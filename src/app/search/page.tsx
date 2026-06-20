// src/app/search/page.tsx
import { searchGames, getAllGenres } from "@/lib/actions/games";
import { prisma } from "@/lib/db";
import { GameCard } from "@/components/games/GameCard";
import { SearchControls } from "@/components/games/SearchControls";
import Link from "next/link";

export const revalidate = 30;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? "1");

  const [{ games, total, pages }, genres, platforms] = await Promise.all([
    searchGames({
      query: sp.q,
      genre: sp.genre,
      platform: sp.platform,
      developer: sp.developer,
      tag: sp.tag,
      sort: (sp.sort as "rating" | "newest" | "title") ?? "rating",
      page,
    }),
    getAllGenres(),
    prisma.platform.findMany({ orderBy: { name: "asc" } }),
  ]);

  const buildPageHref = (p: number) => {
    const next = new URLSearchParams(sp as Record<string, string>);
    next.set("page", String(p));
    return `/search?${next.toString()}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-7">
      <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold mb-1.5">Catalog</div>
      <h1 className="font-display text-4xl mb-5">All Games</h1>

      <SearchControls
        genres={genres.map((g) => ({ slug: g.slug, name: g.name }))}
        platforms={platforms.map((p) => ({ slug: p.slug, name: p.name }))}
      />

      <div className="text-[11px] font-mono text-t3 mb-4">
        {total} game{total !== 1 ? "s" : ""} found
      </div>

      {games.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🔍</div>
          <div className="text-base font-semibold text-t2 mb-1">No games found</div>
          <div className="text-sm text-t3">Try a different search term or clear the filters</div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {games.map((g) => (
            <GameCard
              key={g.id}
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

      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-9">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={buildPageHref(p)}
              className={`w-8 h-8 flex items-center justify-center rounded-md text-xs ${
                p === page ? "bg-violet text-white" : "bg-surface text-t2 hover:bg-panel"
              }`}
            >
              {p}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
