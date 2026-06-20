// src/components/reviews/ReviewList.tsx
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteReview } from "@/lib/actions/reviews";
import { toast } from "@/components/ui/Toaster";

interface ReviewItem {
  id: string;
  rating: number;
  title: string;
  body: string;
  createdAt: Date;
  userId: string;
  user: { id: string; name: string | null; image: string | null };
}

export function ReviewList({
  reviews,
  gameSlug,
  currentUserId,
  isAdmin,
}: {
  reviews: ReviewItem[];
  gameSlug: string;
  currentUserId?: string;
  isAdmin?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (reviews.length === 0) {
    return <div className="text-center py-7 text-sm text-t3">No reviews yet — be the first to share your thoughts.</div>;
  }

  const handleDelete = (id: string) => {
    startTransition(async () => {
      const res = await deleteReview(id, gameSlug);
      if (res.error) {
        toast(res.error, "error");
        return;
      }
      toast("Review deleted", "info");
      router.refresh();
    });
  };

  return (
    <div className="divide-y divide-white/[0.04]">
      {reviews.map((r) => {
        const initials = (r.user.name ?? "U").slice(0, 2).toUpperCase();
        const canDelete = currentUserId === r.userId || isAdmin;
        return (
          <div key={r.id} className="py-4">
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-8 h-8 rounded-full bg-violet flex items-center justify-center text-[11px] font-bold flex-shrink-0">
                {initials}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{r.user.name ?? "Anonymous"}</div>
                <div className="text-amber text-xs">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
              </div>
              <div className="text-[10px] font-mono text-t3">
                {new Date(r.createdAt).toLocaleDateString()}
              </div>
              {canDelete && (
                <button
                  onClick={() => handleDelete(r.id)}
                  disabled={pending}
                  className="text-[11px] text-t3 hover:text-red transition ml-1"
                >
                  Delete
                </button>
              )}
            </div>
            <div className="text-sm font-semibold mb-0.5">{r.title}</div>
            <div className="text-[13px] text-t2 leading-relaxed">{r.body}</div>
          </div>
        );
      })}
    </div>
  );
}
