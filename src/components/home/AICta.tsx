// src/components/home/AICta.tsx
import Link from "next/link";

export function AICta() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <div className="relative rounded-xl2 p-10 md:p-14 bg-violet/[0.07] border border-violet/[0.18] text-center overflow-hidden">
        <div className="relative z-10 max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-lg2 bg-violet/20 border border-violet/35 flex items-center justify-center text-2xl mx-auto mb-4">
            🤖
          </div>
          <div className="text-[10px] text-violet tracking-[0.3em] uppercase font-semibold mb-2.5">
            Powered by AI
          </div>
          <h2 className="font-display text-3xl md:text-4xl mb-3">Your Perfect Game Awaits</h2>
          <p className="text-sm text-t2 leading-relaxed mb-5">
            Tell us what you love and our recommendation engine will analyze your wishlist, ratings,
            and preferences to surface games you have never heard of.
          </p>
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {["Dark fantasy RPGs", "Cozy indie games", "Fast-paced shooters", "Narrative adventures"].map((c) => (
              <span key={c} className="text-[11px] text-t2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                "{c}"
              </span>
            ))}
          </div>
          <Link href="/recommendations" className="inline-block px-7 py-3 rounded-lg bg-violet font-semibold text-sm hover:bg-violet-light transition">
            Get AI Recommendations
          </Link>
        </div>
      </div>
    </section>
  );
}
