'use client';

import Link from "next/link";
import { StarRating } from "@/components/ui/StarRating";

interface GameCardProps {
  slug: string;
  title: string;
  coverImage: string;
  ratingAvg: number;
  genreName?: string;
  year?: number;
}

export function GameCard({ slug, title, coverImage, ratingAvg, genreName, year }: GameCardProps) {
  return (
    <Link
      href={`/games/${slug}`}
      className="group block bg-surface border border-white/[0.07] rounded-md2 overflow-hidden hover:border-violet/30 hover:bg-panel hover:-translate-y-1 transition-all"
    >
      <div className="aspect-[3/4] bg-panel overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImage}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              `https://placehold.co/300x400/1a1a24/6b6680?text=${encodeURIComponent(title)}`;
          }}
        />
      </div>
      <div className="p-3">
        <div className="text-[13px] font-semibold truncate">{title}</div>
        <div className="text-[11px] text-t3 mt-0.5">
          {genreName ?? ""} {genreName && year ? "·" : ""} {year ?? ""}
        </div>
        <div className="mt-1">
          <StarRating value={ratingAvg} />
          <span className="text-[11px] text-amber font-semibold ml-1">{ratingAvg.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
