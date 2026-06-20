// src/components/reviews/ReviewForm.tsx
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitReview } from "@/lib/actions/reviews";
import { toast } from "@/components/ui/Toaster";

export function ReviewForm({
  gameId,
  gameSlug,
  isSignedIn,
}: {
  gameId: string;
  gameSlug: string;
  isSignedIn: boolean;
}) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (!isSignedIn) {
    return (
      <div className="text-center py-5 text-sm text-t3 bg-surface border border-white/10 rounded-lg2 mb-5">
        <button onClick={() => router.push("/auth/signin")} className="text-violet font-semibold hover:underline">
          Sign in
        </button>{" "}
        to leave a review
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return toast("Please select a star rating", "error");
    if (title.trim().length < 3) return toast("Title must be at least 3 characters", "error");
    if (body.trim().length < 10) return toast("Review must be at least 10 characters", "error");

    const fd = new FormData();
    fd.set("gameId", gameId);
    fd.set("gameSlug", gameSlug);
    fd.set("rating", String(rating));
    fd.set("title", title);
    fd.set("body", body);

    startTransition(async () => {
      const res = await submitReview(fd);
      if (res.error) {
        toast(res.error, "error");
        return;
      }
      toast("Review submitted!", "success");
      setRating(0);
      setTitle("");
      setBody("");
      router.refresh();
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-white/10 rounded-lg2 p-5 mb-6">
      <div className="text-sm font-semibold mb-3">Leave a Review</div>
      <div className="flex gap-1 mb-3" role="group" aria-label="Star rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setRating(n)}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            className={`text-2xl transition-transform ${
              n <= (hover || rating) ? "text-amber scale-110" : "text-white/15"
            }`}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
          >
            ★
          </button>
        ))}
      </div>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Review title"
        className="w-full mb-2 px-3 py-2 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40"
        maxLength={100}
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Share your thoughts on this game…"
        className="w-full h-20 px-3 py-2 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40 resize-none"
        maxLength={2000}
      />
      <div className="flex justify-end mt-2.5">
        <button
          type="submit"
          disabled={pending}
          className="px-5 py-2 rounded-md bg-violet text-sm font-semibold hover:bg-violet-light transition disabled:opacity-50"
        >
          {pending ? "Submitting…" : "Submit Review"}
        </button>
      </div>
    </form>
  );
}
