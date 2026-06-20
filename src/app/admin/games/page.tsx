// src/app/admin/games/page.tsx
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AddGameForm } from "@/components/admin/AddGameForm";
import { GameRowActions } from "@/components/admin/GameRowActions";

export default async function AdminGamesPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") redirect("/");

  const games = await prisma.game.findMany({
    orderBy: { createdAt: "desc" },
    include: { genres: { include: { genre: true } } },
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-9">
      <div className="font-display text-3xl mb-1">Manage Games</div>
      <div className="text-xs text-t3 mb-6">{games.length} games in catalog</div>

      <AddGameForm />

      <div className="bg-surface border border-white/10 rounded-xl2 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Title</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Genre</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Rating</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Reviews</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Flags</th>
            </tr>
          </thead>
          <tbody>
            {games.map((g) => (
              <tr key={g.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                <td className="px-5 py-3 font-semibold">{g.title}</td>
                <td className="px-5 py-3">
                  <span className="badge bg-violet/15 text-violet-light border-violet/30">
                    {g.genres[0]?.genre.name ?? "—"}
                  </span>
                </td>
                <td className="px-5 py-3 text-amber font-semibold">★ {g.ratingAvg.toFixed(1)}</td>
                <td className="px-5 py-3 font-mono text-xs text-t3">{g.reviewCount}</td>
                <td className="px-5 py-3">
                  <GameRowActions gameId={g.id} isFeatured={g.isFeatured} isTrending={g.isTrending} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
