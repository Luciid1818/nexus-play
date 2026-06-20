// src/lib/actions/admin.ts
"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Not authorized");
  }
  return session;
}

const gameSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  storyOverview: z.string().optional(),
  coverImage: z.string().url(),
  releaseDate: z.string(),
  developerName: z.string().min(1),
  publisherName: z.string().min(1),
  price: z.coerce.number().optional(),
  ageRating: z.string().optional(),
  playtime: z.coerce.number().optional(),
  isFeatured: z.coerce.boolean().optional(),
  isTrending: z.coerce.boolean().optional(),
  isNewRelease: z.coerce.boolean().optional(),
  genreNames: z.string().optional(), // comma separated
});

export async function createGame(formData: FormData) {
  await requireAdmin();

  const parsed = gameSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    storyOverview: formData.get("storyOverview") ?? undefined,
    coverImage: formData.get("coverImage"),
    releaseDate: formData.get("releaseDate"),
    developerName: formData.get("developerName"),
    publisherName: formData.get("publisherName"),
    price: formData.get("price") || undefined,
    ageRating: formData.get("ageRating") ?? undefined,
    playtime: formData.get("playtime") || undefined,
    isFeatured: formData.get("isFeatured") === "on",
    isTrending: formData.get("isTrending") === "on",
    isNewRelease: formData.get("isNewRelease") === "on",
    genreNames: formData.get("genreNames") ?? undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid game data." };
  }

  const data = parsed.data;

  const developer = await prisma.developer.upsert({
    where: { name: data.developerName },
    update: {},
    create: { name: data.developerName },
  });
  const publisher = await prisma.publisher.upsert({
    where: { name: data.publisherName },
    update: {},
    create: { name: data.publisherName },
  });

  const genreNames = (data.genreNames ?? "")
    .split(",")
    .map((g) => g.trim())
    .filter(Boolean);

  const genreConnections = [];
  for (const name of genreNames) {
    const slug = name.toLowerCase().replace(/\s+/g, "-");
    const genre = await prisma.genre.upsert({
      where: { slug },
      update: {},
      create: { name, slug },
    });
    genreConnections.push({ genre: { connect: { id: genre.id } } });
  }

  try {
    await prisma.game.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        storyOverview: data.storyOverview,
        coverImage: data.coverImage,
        releaseDate: new Date(data.releaseDate),
        developerId: developer.id,
        publisherId: publisher.id,
        price: data.price,
        ageRating: data.ageRating,
        playtime: data.playtime,
        isFeatured: data.isFeatured ?? false,
        isTrending: data.isTrending ?? false,
        isNewRelease: data.isNewRelease ?? false,
        genres: { create: genreConnections },
      },
    });
  } catch (e: any) {
    if (e.code === "P2002") return { error: "A game with this slug already exists." };
    return { error: "Failed to create game." };
  }

  revalidatePath("/admin/games");
  revalidatePath("/");
  revalidatePath("/search");
  return { success: true };
}

export async function deleteGame(gameId: string) {
  await requireAdmin();
  await prisma.game.delete({ where: { id: gameId } });
  revalidatePath("/admin/games");
  revalidatePath("/");
  revalidatePath("/search");
  return { success: true };
}

export async function toggleGameFlag(gameId: string, flag: "isFeatured" | "isTrending" | "isNewRelease", value: boolean) {
  await requireAdmin();
  await prisma.game.update({ where: { id: gameId }, data: { [flag]: value } });
  revalidatePath("/admin/games");
  revalidatePath("/");
  return { success: true };
}

export async function updateUserRole(userId: string, role: "ADMIN" | "MODERATOR" | "USER") {
  await requireAdmin();
  await prisma.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/admin/users");
  return { success: true };
}

export async function deleteUserAdmin(userId: string) {
  await requireAdmin();
  await prisma.user.delete({ where: { id: userId } });
  revalidatePath("/admin/users");
  return { success: true };
}

export async function deleteReviewAdmin(reviewId: string) {
  await requireAdmin();
  const review = await prisma.review.findUnique({ where: { id: reviewId }, include: { game: true } });
  if (!review) return { error: "Review not found." };
  await prisma.review.delete({ where: { id: reviewId } });
  const agg = await prisma.review.aggregate({ where: { gameId: review.gameId }, _avg: { rating: true }, _count: true });
  await prisma.game.update({
    where: { id: review.gameId },
    data: { ratingAvg: agg._avg.rating ?? 0, ratingCount: agg._count, reviewCount: agg._count },
  });
  revalidatePath("/admin/reviews");
  revalidatePath(`/games/${review.game.slug}`);
  return { success: true };
}
