// src/lib/actions/auth.ts
"use server";

import { prisma } from "@/lib/db";
import bcryptjs from "bcryptjs";
import { z } from "zod";

const signUpSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function registerUser(formData: FormData) {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists." };
  }

  const hashed = await bcryptjs.hash(password, 12);
  await prisma.user.create({
    data: { name, email, password: hashed, role: "USER" },
  });

  return { success: true };
}
