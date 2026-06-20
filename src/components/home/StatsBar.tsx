// src/components/home/StatsBar.tsx
export function StatsBar({
  gameCount,
  reviewCount,
  userCount,
  avgRating,
}: {
  gameCount: number;
  reviewCount: number;
  userCount: number;
  avgRating: number;
}) {
  const stats = [
    { label: "Games", value: gameCount.toLocaleString() },
    { label: "Reviews", value: reviewCount.toLocaleString() },
    { label: "Players", value: userCount.toLocaleString() },
    { label: "Avg Rating", value: avgRating.toFixed(1) },
  ];
  return (
    <div className="border-y border-white/10 bg-white/[0.015] grid grid-cols-2 md:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} className={`text-center py-5 ${i < stats.length - 1 ? "border-r border-white/10" : ""}`}>
          <div className="font-display text-2xl">{s.value}</div>
          <div className="text-[9px] font-mono text-t3 tracking-[0.18em] uppercase mt-1">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
