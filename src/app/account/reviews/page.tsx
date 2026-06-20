// src/app/account/reviews/page.tsx
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function MyReviewsPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin?callbackUrl=/account/reviews");

  const reviews = await prisma.review.findMany({
    where: { userId: session.user.id },
    include: { game: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl mx-auto px-6 py-9">
      <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold mb-1.5">My Activity</div>
      <h1 className="font-display text-4xl mb-7">My Reviews</h1>

      {reviews.length === 0 ? (
        <div className="text-center py-16 text-t3">You haven't written any reviews yet.</div>
      ) : (
        <div className="bg-surface border border-white/10 rounded-xl2 divide-y divide-white/[0.04]">
          {reviews.map((r) => (
            <div key={r.id} className="flex gap-3.5 p-4 items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={r.game.coverImage}
                alt={r.game.title}
                className="w-10 h-14 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <Link href={`/games/${r.game.slug}`} className="text-sm font-semibold hover:text-violet-light transition truncate block">
                  {r.game.title}
                </Link>
                <div className="text-amber text-xs mt-0.5">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                <div className="text-xs font-semibold mt-1">{r.title}</div>
                <div className="text-[12px] text-t2 mt-0.5 leading-relaxed">{r.body}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
