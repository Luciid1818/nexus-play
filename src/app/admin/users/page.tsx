// src/app/admin/users/page.tsx
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { UserRowActions } from "@/components/admin/UserRowActions";

export default async function AdminUsersPage() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") redirect("/");

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { reviews: true, wishlist: true } } },
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-9">
      <div className="font-display text-3xl mb-1">Manage Users</div>
      <div className="text-xs text-t3 mb-6">{users.length} registered users</div>

      <div className="bg-surface border border-white/10 rounded-xl2 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">User</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Email</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Reviews</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Wishlist</th>
              <th className="text-left px-5 py-3 text-[9px] font-mono text-t3 uppercase tracking-wider">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const initials = (u.name ?? "U").slice(0, 2).toUpperCase();
              return (
                <tr key={u.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-violet flex items-center justify-center text-[10px] font-bold">{initials}</div>
                      <span className="font-semibold">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-t2">{u.email}</td>
                  <td className="px-5 py-3 font-mono text-xs text-t3">{u._count.reviews}</td>
                  <td className="px-5 py-3 font-mono text-xs text-t3">{u._count.wishlist}</td>
                  <td className="px-5 py-3">
                    <UserRowActions userId={u.id} role={u.role} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
