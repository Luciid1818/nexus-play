// src/components/admin/GameRowActions.tsx
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteGame, toggleGameFlag } from "@/lib/actions/admin";
import { toast } from "@/components/ui/Toaster";

export function GameRowActions({
  gameId,
  isFeatured,
  isTrending,
}: {
  gameId: string;
  isFeatured: boolean;
  isTrending: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (!confirm("Delete this game permanently? This also removes its reviews and wishlist entries.")) return;
    startTransition(async () => {
      await deleteGame(gameId);
      toast("Game deleted", "info");
      router.refresh();
    });
  };

  const handleToggle = (flag: "isFeatured" | "isTrending", value: boolean) => {
    startTransition(async () => {
      await toggleGameFlag(gameId, flag, value);
      router.refresh();
    });
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleToggle("isFeatured", !isFeatured)}
        disabled={pending}
        className={`text-[10px] px-2 py-1 rounded-full border ${
          isFeatured ? "bg-violet/15 border-violet/40 text-violet-light" : "border-white/10 text-t3"
        }`}
      >
        Featured
      </button>
      <button
        onClick={() => handleToggle("isTrending", !isTrending)}
        disabled={pending}
        className={`text-[10px] px-2 py-1 rounded-full border ${
          isTrending ? "bg-cyan/15 border-cyan/40 text-cyan" : "border-white/10 text-t3"
        }`}
      >
        Trending
      </button>
      <button onClick={handleDelete} disabled={pending} className="text-[11px] text-red hover:underline ml-1">
        Delete
      </button>
    </div>
  );
}
