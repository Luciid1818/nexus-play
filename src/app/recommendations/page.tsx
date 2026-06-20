// src/app/recommendations/page.tsx
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { getAIRecommendations } from "@/lib/actions/recommendations";
import { StarRating } from "@/components/ui/StarRating";
import { toast } from "@/components/ui/Toaster";

interface RecGame {
  id: string;
  slug: string;
  title: string;
  coverImage: string;
  ratingAvg: number;
  aiReason: string;
}

export default function RecommendationsPage() {
  const [prompt, setPrompt] = useState("");
  const [results, setResults] = useState<RecGame[] | null>(null);
  const [pending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await getAIRecommendations(prompt);
      if (res.error) {
        toast(res.error, "error");
        return;
      }
      setResults(res.recommendations as RecGame[]);
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-9">
      <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold mb-1.5">Powered by AI</div>
      <h1 className="font-display text-4xl mb-3">AI Recommendations</h1>
      <p className="text-sm text-t2 leading-relaxed mb-7 max-w-xl">
        Describe what you enjoy and our AI will pick matching games from the catalog. Connect a{" "}
        <code className="bg-surface px-1.5 py-0.5 rounded text-xs">GEMINI_API_KEY</code> in{" "}
        <code className="bg-surface px-1.5 py-0.5 rounded text-xs">.env.local</code> to enable this.
      </p>

      <form onSubmit={handleSubmit} className="bg-surface border border-white/10 rounded-xl2 p-6 mb-9">
        <label className="block text-sm font-semibold mb-2.5">Describe what you enjoy:</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. I love dark fantasy RPGs with deep lore and punishing combat…"
          className="w-full h-22 px-3.5 py-3 bg-panel border border-white/10 rounded-md2 text-sm outline-none focus:border-violet/40 resize-none"
        />
        <div className="flex items-center gap-2.5 mt-3.5">
          <button
            type="submit"
            disabled={pending}
            className="px-5 py-2.5 rounded-md2 bg-violet font-semibold text-sm hover:bg-violet-light transition disabled:opacity-50"
          >
            {pending ? "Thinking…" : "Get Recommendations"}
          </button>
        </div>
      </form>

      {results && (
        <div>
          <h2 className="font-display text-2xl mb-4">Your Matches</h2>
          {results.length === 0 ? (
            <p className="text-t3 text-sm">No matches found — try describing your taste differently.</p>
          ) : (
            <div className="space-y-3">
              {results.map((g) => (
                <Link
                  key={g.id}
                  href={`/games/${g.slug}`}
                  className="flex gap-4 bg-surface border border-white/10 rounded-md2 p-4 hover:border-violet/30 transition"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.coverImage} alt={g.title} className="w-16 h-22 object-cover rounded-md flex-shrink-0" />
                  <div>
                    <div className="font-semibold">{g.title}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <StarRating value={g.ratingAvg} />
                      <span className="text-amber text-xs font-semibold">{g.ratingAvg.toFixed(1)}</span>
                    </div>
                    <div className="text-[12px] text-t2 mt-1.5 leading-relaxed">{g.aiReason}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
