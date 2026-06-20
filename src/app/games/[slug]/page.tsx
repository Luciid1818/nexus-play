// src/app/games/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { getGameBySlug, getSimilarGames } from "@/lib/actions/games";
import { getWishlistStatus } from "@/lib/actions/wishlist";
import { auth } from "@/lib/auth";
import { StarRating } from "@/components/ui/StarRating";
import { WishlistButton } from "@/components/games/WishlistButton";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { ReviewList } from "@/components/reviews/ReviewList";
import { GameCard } from "@/components/games/GameCard";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGameBySlug(slug);
  if (!game) return { title: "Game Not Found — NexusPlay" };
  return {
    title: `${game.title} — NexusPlay`,
    description: game.description.slice(0, 160),
  };
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = await getGameBySlug(slug);
  if (!game) notFound();

  const session = await auth();
  const [inWishlist, similarGames] = await Promise.all([
    getWishlistStatus(game.id),
    getSimilarGames(game.id, game.genres.map((g) => g.genreId)),
  ]);

  const year = new Date(game.releaseDate).getFullYear();

  return (
    <div className="max-w-6xl mx-auto px-6 py-6">
      <Link href="/search" className="inline-flex items-center gap-1.5 text-sm text-t2 hover:text-t1 px-3 py-1.5 rounded-md hover:bg-surface transition mb-7">
        ← Back to Discover
      </Link>

      <div className="grid md:grid-cols-[280px_1fr] gap-9 mb-10">
        <div className="rounded-xl2 overflow-hidden border border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={game.coverImage || `https://placehold.co/600x900/1a1a24/6b6680?text=${encodeURIComponent(game.title)}`}
            alt={game.title}
            className="w-full aspect-[3/4] object-cover"
          />
        </div>

        <div>
          <div className="flex gap-2 flex-wrap mb-3">
            <span className="badge bg-violet/15 text-violet-light border-violet/30">
              {game.genres[0]?.genre.name}
            </span>
            <span className="badge bg-white/5 text-t2 border-white/10">{year}</span>
            {game.ageRating && <span className="badge bg-white/5 text-t2 border-white/10">{game.ageRating}</span>}
          </div>
          <h1 className="font-display text-4xl md:text-5xl mb-3">{game.title}</h1>
          <div className="flex items-center gap-2 mb-1.5">
            <StarRating value={game.ratingAvg} size="lg" />
            <span className="text-base font-bold text-amber">{game.ratingAvg.toFixed(1)} / 5</span>
            <span className="text-xs text-t3">· {game.ratingCount.toLocaleString()} reviews</span>
          </div>
          <p className="text-sm text-t2 leading-relaxed my-4 max-w-2xl">{game.description}</p>
          {game.storyOverview && (
            <p className="text-sm text-t3 leading-relaxed mb-4 max-w-2xl italic">{game.storyOverview}</p>
          )}

          <div className="grid grid-cols-3 gap-2.5 my-5 max-w-lg">
            <div className="bg-surface border border-white/10 rounded-md2 p-3.5">
              <div className="text-[9px] font-mono text-t3 tracking-wider uppercase mb-1">Developer</div>
              <div className="text-sm font-semibold">{game.developer.name}</div>
            </div>
            <div className="bg-surface border border-white/10 rounded-md2 p-3.5">
              <div className="text-[9px] font-mono text-t3 tracking-wider uppercase mb-1">Publisher</div>
              <div className="text-sm font-semibold">{game.publisher.name}</div>
            </div>
            <div className="bg-surface border border-white/10 rounded-md2 p-3.5">
              <div className="text-[9px] font-mono text-t3 tracking-wider uppercase mb-1">Playtime</div>
              <div className="text-sm font-semibold text-cyan">{game.playtime ? `${game.playtime}h avg` : "—"}</div>
            </div>
          </div>

          <div className="flex gap-1.5 flex-wrap mb-5">
            {game.platforms.map((p) => (
              <span key={p.platformId} className="badge bg-white/5 text-t2 border-white/10">
                {p.platform.name}
              </span>
            ))}
          </div>
          <div className="flex gap-1.5 flex-wrap mb-6">
            {game.tags.map((t) => (
              <span key={t.tagId} className="badge bg-cyan/10 text-cyan border-cyan/25">
                #{t.tag.name}
              </span>
            ))}
          </div>

          <WishlistButton
            gameId={game.id}
            gameSlug={game.slug}
            initialState={inWishlist}
            isSignedIn={!!session?.user}
          />
        </div>
      </div>

      {game.screenshots.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-2xl mb-4">Screenshots</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {game.screenshots.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.id}
                src={s.url || `https://placehold.co/1200x800/1a1a24/6b6680?text=${encodeURIComponent(s.caption ?? game.title)}`}
                alt={s.caption ?? game.title}
                className="rounded-md2 aspect-video object-cover border border-white/10"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = `https://placehold.co/1200x800/1a1a24/6b6680?text=${encodeURIComponent(s.caption ?? game.title)}`;
                }}
              />
            ))}
          </div>
        </div>
      )}

      {game.trailers.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-2xl mb-4">Trailer</h2>
          <div className="aspect-video rounded-md2 overflow-hidden border border-white/10">
            <iframe
              src={game.trailers[0].url}
              title={game.trailers[0].title ?? "Trailer"}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        </div>
      )}

      <div className="border-t border-white/10 pt-9 mb-12">
        <h2 className="font-display text-3xl mb-5">Reviews</h2>
        <ReviewForm gameId={game.id} gameSlug={game.slug} isSignedIn={!!session?.user} />
        <ReviewList
          reviews={game.reviews}
          gameSlug={game.slug}
          currentUserId={session?.user?.id}
          isAdmin={session?.user?.role === "ADMIN"}
        />
      </div>

      {similarGames.length > 0 && (
        <div className="mb-10">
          <h2 className="font-display text-3xl mb-5">Similar Games</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {similarGames.map((g) => (
              <GameCard
                key={g.id}
                slug={g.slug}
                title={g.title}
                coverImage={g.coverImage}
                ratingAvg={g.ratingAvg}
                year={new Date(g.releaseDate).getFullYear()}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
