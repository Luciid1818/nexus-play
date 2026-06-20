// src/app/page.tsx
import {
  getFeaturedGames,
  getTrendingGames,
  getNewReleases,
  getTopRatedGames,
  getAllGenres,
  getHomeStats,
  getMobileGames,
} from "@/lib/actions/games";
import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { GameRow } from "@/components/home/GameRow";
import { GenreGrid } from "@/components/home/GenreGrid";
import { AICta } from "@/components/home/AICta";

// Revalidate this page every 60 seconds so new admin-added games show up
// without needing a full redeploy.
export const revalidate = 60;

export default async function HomePage() {
  const [featured, trending, newReleases, topRated, genres, stats, mobileGames] = await Promise.all([
    getFeaturedGames(),
    getTrendingGames(),
    getNewReleases(),
    getTopRatedGames(),
    getAllGenres(),
    getHomeStats(),
    getMobileGames(),
  ]);

  return (
    <div>
      <Hero games={featured} />
      <StatsBar {...stats} />
      <GameRow eyebrow="Right Now" title="Trending" games={trending} viewAllHref="/search?sort=rating" />
      <GameRow eyebrow="Just Dropped" title="New Releases" games={newReleases} viewAllHref="/search?sort=newest" />
      <GameRow eyebrow="Critically Acclaimed" title="Top Rated" games={topRated} viewAllHref="/search?sort=rating" />
      <GameRow eyebrow="Mobile Gaming" title="Popular Mobile Games" games={mobileGames} viewAllHref="/search" />
      <GenreGrid genres={genres} />
      <AICta />
    </div>
  );
}
