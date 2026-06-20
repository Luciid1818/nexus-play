// src/app/account/wishlist/page.tsx
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getUserWishlist } from "@/lib/actions/wishlist";
import { GameCard } from "@/components/games/GameCard";

export default async function WishlistPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin?callbackUrl=/account/wishlist");

  const entries = await getUserWishlist();

  return (
    <div className="max-w-6xl mx-auto px-6 py-9">
      <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold mb-1.5">Your Saves</div>
      <h1 className="font-display text-4xl mb-7">Wishlist</h1>

      {entries.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">❤️</div>
          <div className="text-base font-semibold text-t2 mb-1">Your wishlist is empty</div>
          <div className="text-sm text-t3 mb-5">Browse games and save your favourites</div>
          <Link href="/search" className="px-6 py-2.5 rounded-md2 bg-violet font-semibold text-sm hover:bg-violet-light transition">
            Browse Games
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {entries.map((e) => (
            <GameCard
              key={e.id}
              slug={e.game.slug}
              title={e.game.title}
              coverImage={e.game.coverImage}
              ratingAvg={e.game.ratingAvg}
              genreName={e.game.genres[0]?.genre.name}
              year={new Date(e.game.releaseDate).getFullYear()}
            />
          ))}
        </div>
      )}
    </div>
  );
}
