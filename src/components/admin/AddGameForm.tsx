// src/components/admin/AddGameForm.tsx
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createGame } from "@/lib/actions/admin";
import { toast } from "@/components/ui/Toaster";

export function AddGameForm() {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await createGame(fd);
      if (res.error) {
        toast(res.error, "error");
        return;
      }
      toast("Game created!", "success");
      setOpen(false);
      router.refresh();
    });
  };

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="px-5 py-2.5 rounded-md2 bg-violet font-semibold text-sm hover:bg-violet-light transition mb-5">
        + Add New Game
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-white/10 rounded-xl2 p-6 mb-7 grid md:grid-cols-2 gap-3.5">
      <input name="title" required placeholder="Title" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="slug" required placeholder="Slug (e.g. elden-ring)" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="coverImage" required placeholder="Cover image URL" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40 md:col-span-2" />
      <textarea name="description" required placeholder="Description" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40 md:col-span-2 h-20 resize-none" />
      <textarea name="storyOverview" placeholder="Story overview (optional)" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40 md:col-span-2 h-16 resize-none" />
      <input name="developerName" required placeholder="Developer name" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="publisherName" required placeholder="Publisher name" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="releaseDate" type="date" required className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="genreNames" placeholder="Genres, comma separated (e.g. RPG, Action)" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="price" type="number" step="0.01" placeholder="Price (USD)" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="ageRating" placeholder="Age rating (e.g. M)" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />
      <input name="playtime" type="number" placeholder="Avg playtime (hours)" className="px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/40" />

      <div className="flex gap-4 md:col-span-2 text-xs text-t2">
        <label className="flex items-center gap-1.5"><input type="checkbox" name="isFeatured" /> Featured</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" name="isTrending" /> Trending</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" name="isNewRelease" /> New Release</label>
      </div>

      <div className="md:col-span-2 flex gap-2.5">
        <button type="submit" disabled={pending} className="px-5 py-2.5 rounded-md2 bg-violet font-semibold text-sm hover:bg-violet-light transition disabled:opacity-50">
          {pending ? "Creating…" : "Create Game"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="px-5 py-2.5 rounded-md2 border border-white/10 text-sm text-t2 hover:text-t1 transition">
          Cancel
        </button>
      </div>
    </form>
  );
}
