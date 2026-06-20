// src/lib/actions/wishlist.ts
"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function toggleWishlist(gameId: string, gameSlug: string) {
  const session = await auth();
  if (!session?.user) return { error: "Sign in to use your wishlist.", inWishlist: false };

  const existing = await prisma.wishlistEntry.findUnique({
    where: { userId_gameId: { userId: session.user.id, gameId } },
  });

  if (existing) {
    await prisma.wishlistEntry.delete({ where: { id: existing.id } });
    revalidatePath(`/games/${gameSlug}`);
    revalidatePath("/account/wishlist");
    return { success: true, inWishlist: false };
  }

  await prisma.wishlistEntry.create({
    data: { userId: session.user.id, gameId },
  });
  revalidatePath(`/games/${gameSlug}`);
  revalidatePath("/account/wishlist");
  return { success: true, inWishlist: true };
}

export async function getWishlistStatus(gameId: string) {
  const session = await auth();
  if (!session?.user) return false;
  const existing = await prisma.wishlistEntry.findUnique({
    where: { userId_gameId: { userId: session.user.id, gameId } },
  });
  return !!existing;
}

export async function getUserWishlist() {
  const session = await auth();
  if (!session?.user) return [];
  return prisma.wishlistEntry.findMany({
    where: { userId: session.user.id },
    include: {
      game: {
        include: { genres: { include: { genre: true } } },
      },
    },
    orderBy: { addedAt: "desc" },
  });
}
