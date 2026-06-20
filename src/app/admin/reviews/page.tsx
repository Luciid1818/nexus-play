// src/app/admin/reviews/page.tsx
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ReviewRowActions } from "@/components/admin/ReviewRowActions";

export default async function AdminReviewsPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") redirect("/");

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { user: true, game: true },
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-9">
      <div className="font-display text-3xl mb-1">Manage Reviews</div>
      <div className="text-xs text-t3 mb-6">{reviews.length} most recent reviews</div>

      <div className="bg-surface border border-white/10 rounded-xl2 divide-y divide-white/[0.04]">
        {reviews.map((r) => (
          <div key={r.id} className="p-4 flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold">{r.game.title}</span>
                <span className="text-t3 text-xs">by {r.user.name}</span>
                <span className="text-amber text-xs">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
              </div>
              <div className="text-xs font-semibold mt-1">{r.title}</div>
              <div className="text-[12px] text-t2 mt-0.5 leading-relaxed">{r.body}</div>
            </div>
            <ReviewRowActions reviewId={r.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
