// src/app/account/page.tsx
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin?callbackUrl=/account");

  const [wishlistCount, reviewCount, user] = await Promise.all([
    prisma.wishlistEntry.count({ where: { userId: session.user.id } }),
    prisma.review.count({ where: { userId: session.user.id } }),
    prisma.user.findUnique({ where: { id: session.user.id } }),
  ]);

  const initials = (user?.name ?? "U").slice(0, 2).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto px-6 py-9">
      <div className="bg-surface border border-white/10 rounded-xl2 p-7 flex items-center gap-5 mb-5">
        <div className="w-18 h-18 w-[72px] h-[72px] rounded-full bg-violet flex items-center justify-center text-2xl font-bold border-[3px] border-violet/40 flex-shrink-0">
          {initials}
        </div>
        <div>
          <div className="font-display text-3xl">{user?.name}</div>
          <div className="text-sm text-t3 mt-0.5">{user?.email}</div>
          <div className="text-[11px] font-mono text-t3 mt-1.5">
            Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : ""}
          </div>
          {user?.role === "ADMIN" && (
            <span className="badge bg-red/15 text-red border-red/30 mt-2 inline-flex">Admin</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <Link href="/account/wishlist" className="bg-surface border border-white/10 rounded-md2 p-4 text-center hover:border-violet/30 transition">
          <div className="font-display text-2xl">{wishlistCount}</div>
          <div className="text-[9px] font-mono text-t3 uppercase tracking-wide mt-1">Wishlist</div>
        </Link>
        <Link href="/account/reviews" className="bg-surface border border-white/10 rounded-md2 p-4 text-center hover:border-violet/30 transition">
          <div className="font-display text-2xl">{reviewCount}</div>
          <div className="text-[9px] font-mono text-t3 uppercase tracking-wide mt-1">Reviews</div>
        </Link>
        <div className="bg-surface border border-white/10 rounded-md2 p-4 text-center">
          <div className="font-display text-xl">{reviewCount >= 5 ? "Pro" : "Explorer"}</div>
          <div className="text-[9px] font-mono text-t3 uppercase tracking-wide mt-1">Rank</div>
        </div>
      </div>

      <div className="flex gap-3">
        <Link href="/account/wishlist" className="px-5 py-2.5 rounded-md2 border border-white/10 text-sm hover:border-violet/40 transition">
          View Wishlist
        </Link>
        <Link href="/account/reviews" className="px-5 py-2.5 rounded-md2 border border-white/10 text-sm hover:border-violet/40 transition">
          View My Reviews
        </Link>
        {user?.role === "ADMIN" && (
          <Link href="/admin" className="px-5 py-2.5 rounded-md2 bg-red/10 border border-red/30 text-red text-sm hover:bg-red/15 transition">
            Admin Dashboard
          </Link>
        )}
      </div>
    </div>
  );
}
