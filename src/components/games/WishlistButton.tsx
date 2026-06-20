// src/components/games/WishlistButton.tsx
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleWishlist } from "@/lib/actions/wishlist";
import { toast } from "@/components/ui/Toaster";

export function WishlistButton({
  gameId,
  gameSlug,
  initialState,
  isSignedIn,
}: {
  gameId: string;
  gameSlug: string;
  initialState: boolean;
  isSignedIn: boolean;
}) {
  const [inWishlist, setInWishlist] = useState(initialState);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleClick = () => {
    if (!isSignedIn) {
      toast("Sign in to save games to your wishlist", "error");
      router.push("/auth/signin");
      return;
    }
    startTransition(async () => {
      const res = await toggleWishlist(gameId, gameSlug);
      if (res.error) {
        toast(res.error, "error");
        return;
      }
      setInWishlist(res.inWishlist);
      toast(res.inWishlist ? "Added to wishlist" : "Removed from wishlist", "success");
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className={`px-6 py-3 rounded-lg border text-sm font-semibold transition disabled:opacity-50 ${
        inWishlist
          ? "bg-red/10 border-red/35 text-red"
          : "border-white/15 text-t2 hover:text-t1 hover:bg-red/5 hover:border-red/25"
      }`}
    >
      {inWishlist ? "❤️ Saved" : "🤍 Add to Wishlist"}
    </button>
  );
}
