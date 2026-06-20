// src/components/ui/StarRating.tsx
export function StarRating({ value, size = "sm" }: { value: number; size?: "sm" | "md" | "lg" }) {
  const full = Math.round(value);
  const cls = size === "lg" ? "text-lg" : size === "md" ? "text-base" : "text-xs";
  return (
    <span className={`text-amber ${cls}`}>
      {"★".repeat(full)}
      {"☆".repeat(5 - full)}
    </span>
  );
}
