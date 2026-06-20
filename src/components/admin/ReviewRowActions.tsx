// src/components/admin/ReviewRowActions.tsx
"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteReviewAdmin } from "@/lib/actions/admin";
import { toast } from "@/components/ui/Toaster";

export function ReviewRowActions({ reviewId }: { reviewId: string }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (!confirm("Delete this review?")) return;
    startTransition(async () => {
      const res = await deleteReviewAdmin(reviewId);
      if (res.error) {
        toast(res.error, "error");
        return;
      }
      toast("Review deleted", "info");
      router.refresh();
    });
  };

  return (
    <button onClick={handleDelete} disabled={pending} className="text-[11px] text-red hover:underline">
      Delete
    </button>
  );
}
