// src/app/admin/page.tsx
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function AdminDashboard() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") redirect("/");

  const [gameCount, userCount, reviewCount, wishlistCount] = await Promise.all([
    prisma.game.count(),
    prisma.user.count(),
    prisma.review.count(),
    prisma.wishlistEntry.count(),
  ]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-9">
      <div className="bg-surface border border-red/[0.18] rounded-xl2 p-6 flex items-center justify-between mb-6">
        <div>
          <div className="font-display text-3xl">Admin Dashboard</div>
          <div className="text-xs text-t3 mt-0.5">NexusPlay management panel</div>
        </div>
        <span className="badge bg-red/15 text-red border-red/30">Admin Access</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7">
        {[
          { label: "Total Games", value: gameCount },
          { label: "Registered Users", value: userCount },
          { label: "Total Reviews", value: reviewCount },
          { label: "Wishlist Entries", value: wishlistCount },
        ].map((s) => (
          <div key={s.label} className="bg-surface border border-white/10 rounded-md2 p-4.5">
            <div className="font-display text-3xl">{s.value}</div>
            <div className="text-[10px] font-mono text-t3 uppercase tracking-wide mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        <Link href="/admin/games" className="bg-surface border border-white/10 rounded-xl2 p-6 hover:border-violet/30 transition">
          <div className="text-2xl mb-2">🎮</div>
          <div className="font-semibold mb-1">Manage Games</div>
          <div className="text-xs text-t3">Add, edit, delete, and feature games</div>
        </Link>
        <Link href="/admin/users" className="bg-surface border border-white/10 rounded-xl2 p-6 hover:border-violet/30 transition">
          <div className="text-2xl mb-2">👥</div>
          <div className="font-semibold mb-1">Manage Users</div>
          <div className="text-xs text-t3">View users and change roles</div>
        </Link>
        <Link href="/admin/reviews" className="bg-surface border border-white/10 rounded-xl2 p-6 hover:border-violet/30 transition">
          <div className="text-2xl mb-2">⭐</div>
          <div className="font-semibold mb-1">Manage Reviews</div>
          <div className="text-xs text-t3">Moderate or remove reviews</div>
        </Link>
      </div>
    </div>
  );
}
