// src/lib/actions/reviews.ts
"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const reviewSchema = z.object({
  gameId: z.string(),
  gameSlug: z.string(),
  rating: z.number().min(1).max(5),
  title: z.string().min(3).max(100),
  body: z.string().min(10).max(2000),
});

async function recalcGameRating(gameId: string) {
  const agg = await prisma.review.aggregate({
    where: { gameId },
    _avg: { rating: true },
    _count: true,
  });
  await prisma.game.update({
    where: { id: gameId },
    data: {
      ratingAvg: agg._avg.rating ?? 0,
      ratingCount: agg._count,
      reviewCount: agg._count,
    },
  });
}

export async function submitReview(formData: FormData) {
  const session = await auth();
  if (!session?.user) return { error: "You must be signed in to leave a review." };

  const parsed = reviewSchema.safeParse({
    gameId: formData.get("gameId"),
    gameSlug: formData.get("gameSlug"),
    rating: Number(formData.get("rating")),
    title: formData.get("title"),
    body: formData.get("body"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid review data." };
  }

  const { gameId, gameSlug, rating, title, body } = parsed.data;

  const existing = await prisma.review.findUnique({
    where: { gameId_userId: { gameId, userId: session.user.id } },
  });
  if (existing) {
    return { error: "You have already reviewed this game. Edit your existing review instead." };
  }

  await prisma.review.create({
    data: { gameId, userId: session.user.id, rating, title, body },
  });

  await recalcGameRating(gameId);
  revalidatePath(`/games/${gameSlug}`);
  return { success: true };
}

export async function deleteReview(reviewId: string, gameSlug: string) {
  const session = await auth();
  if (!session?.user) return { error: "Not signed in." };

  const review = await prisma.review.findUnique({ where: { id: reviewId } });
  if (!review) return { error: "Review not found." };
  if (review.userId !== session.user.id && session.user.role !== "ADMIN") {
    return { error: "Not authorized to delete this review." };
  }

  await prisma.review.delete({ where: { id: reviewId } });
  await recalcGameRating(review.gameId);
  revalidatePath(`/games/${gameSlug}`);
  return { success: true };
}
