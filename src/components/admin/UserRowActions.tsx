// src/components/admin/UserRowActions.tsx
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateUserRole, deleteUserAdmin } from "@/lib/actions/admin";
import { toast } from "@/components/ui/Toaster";

export function UserRowActions({ userId, role }: { userId: string; role: string }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleRoleChange = (newRole: "ADMIN" | "MODERATOR" | "USER") => {
    startTransition(async () => {
      await updateUserRole(userId, newRole);
      toast(`Role updated to ${newRole}`, "success");
      router.refresh();
    });
  };

  const handleDelete = () => {
    if (!confirm("Delete this user permanently?")) return;
    startTransition(async () => {
      await deleteUserAdmin(userId);
      toast("User deleted", "info");
      router.refresh();
    });
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={role}
        disabled={pending}
        onChange={(e) => handleRoleChange(e.target.value as "ADMIN" | "MODERATOR" | "USER")}
        className="bg-panel border border-white/10 rounded-sm2 px-2 py-1 text-[11px] outline-none"
      >
        <option value="USER">User</option>
        <option value="MODERATOR">Moderator</option>
        <option value="ADMIN">Admin</option>
      </select>
      <button onClick={handleDelete} disabled={pending} className="text-[11px] text-red hover:underline">
        Delete
      </button>
    </div>
  );
}
