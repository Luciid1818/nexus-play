// src/lib/actions/games.ts
// All database read queries related to games live here.
// Server Components import these directly (no API round-trip needed).

import { prisma } from "@/lib/db";

export async function getFeaturedGames() {
  return prisma.game.findMany({
    where: { isFeatured: true },
    take: 5,
    orderBy: { ratingAvg: "desc" },
    include: {
      developer: true,
      publisher: true,
      genres: { include: { genre: true } },
      platforms: { include: { platform: true } },
    },
  });
}

export async function getTrendingGames(limit = 10) {
  return prisma.game.findMany({
    where: { isTrending: true },
    take: limit,
    orderBy: { ratingCount: "desc" },
    include: {
      genres: { include: { genre: true } },
    },
  });
}

export async function getMobileGames(limit = 10) {
  return prisma.game.findMany({
    where: { platforms: { some: { platform: { slug: "mobile" } } } },
    take: limit,
    orderBy: { ratingCount: "desc" },
    include: {
      genres: { include: { genre: true } },
    },
  });
}

export async function getNewReleases(limit = 10) {
  return prisma.game.findMany({
    where: { isNewRelease: true },
    take: limit,
    orderBy: { releaseDate: "desc" },
    include: {
      genres: { include: { genre: true } },
    },
  });
}

export async function getTopRatedGames(limit = 10) {
  return prisma.game.findMany({
    take: limit,
    orderBy: { ratingAvg: "desc" },
    include: {
      genres: { include: { genre: true } },
    },
  });
}

export async function getAllGenres() {
  return prisma.genre.findMany({
    include: { _count: { select: { games: true } } },
    orderBy: { name: "asc" },
  });
}

export async function getHomeStats() {
  const [gameCount, reviewCount, userCount, avgRating] = await Promise.all([
    prisma.game.count(),
    prisma.review.count(),
    prisma.user.count(),
    prisma.game.aggregate({ _avg: { ratingAvg: true } }),
  ]);
  return {
    gameCount,
    reviewCount,
    userCount,
    avgRating: avgRating._avg.ratingAvg ?? 0,
  };
}

export async function getGameBySlug(slug: string) {
  return prisma.game.findUnique({
    where: { slug },
    include: {
      developer: true,
      publisher: true,
      genres: { include: { genre: true } },
      platforms: { include: { platform: true } },
      tags: { include: { tag: true } },
      screenshots: { orderBy: { order: "asc" } },
      trailers: true,
      reviews: {
        include: { user: { select: { id: true, name: true, image: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function getSimilarGames(gameId: string, genreIds: string[], limit = 6) {
  if (genreIds.length === 0) return [];
  return prisma.game.findMany({
    where: {
      id: { not: gameId },
      genres: { some: { genreId: { in: genreIds } } },
    },
    take: limit,
    orderBy: { ratingAvg: "desc" },
  });
}

export interface SearchFilters {
  query?: string;
  genre?: string;
  platform?: string;
  developer?: string;
  tag?: string;
  sort?: "rating" | "newest" | "title";
  page?: number;
  pageSize?: number;
}

export async function searchGames(filters: SearchFilters) {
  const {
    query,
    genre,
    platform,
    developer,
    tag,
    sort = "rating",
    page = 1,
    pageSize = 20,
  } = filters;

  const where: any = { AND: [] };

  if (query) {
    where.AND.push({
      OR: [
        { title: { contains: query } },
        { description: { contains: query } },
      ],
    });
  }
  if (genre) where.AND.push({ genres: { some: { genre: { slug: genre } } } });
  if (platform) where.AND.push({ platforms: { some: { platform: { slug: platform } } } });
  if (developer) where.AND.push({ developer: { name: { contains: developer } } });
  if (tag) where.AND.push({ tags: { some: { tag: { slug: tag } } } });

  const orderBy =
    sort === "newest"
      ? { releaseDate: "desc" as const }
      : sort === "title"
      ? { title: "asc" as const }
      : { ratingAvg: "desc" as const };

  const [games, total] = await Promise.all([
    prisma.game.findMany({
      where: where.AND.length ? where : {},
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { genres: { include: { genre: true } } },
    }),
    prisma.game.count({ where: where.AND.length ? where : {} }),
  ]);

  return { games, total, pages: Math.ceil(total / pageSize) };
}
