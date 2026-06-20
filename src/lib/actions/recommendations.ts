// src/lib/actions/recommendations.ts
"use server";

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function getAIRecommendations(prompt: string) {
  if (!prompt || prompt.trim().length < 5) {
    return { error: "Tell us a bit more about what you enjoy." };
  }

  const games = await prisma.game.findMany({
    take: 40,
    orderBy: { ratingAvg: "desc" },
    include: { genres: { include: { genre: true } }, tags: { include: { tag: true } } },
  });

  const catalogSummary = games
    .map(
      (g) =>
        `${g.title} | genres: ${g.genres.map((x) => x.genre.name).join(", ")} | tags: ${g.tags
          .map((x) => x.tag.name)
          .join(", ")} | rating: ${g.ratingAvg.toFixed(1)}`
    )
    .join("\n");

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      error:
        "AI recommendations require a GEMINI_API_KEY in .env.local. Add your key to enable live AI responses.",
    };
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a game recommendation engine for NexusPlay. A user said: "${prompt}".
Here is the available game catalog:
${catalogSummary}

Pick the 5 best matching games from this exact catalog (use exact titles only) and respond ONLY with valid JSON in this format, no markdown, no preamble:
{"recommendations":[{"title":"exact title from catalog","reason":"one sentence explaining why this matches"}]}`,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!res.ok) {
      return { error: "AI service is temporarily unavailable. Please try again." };
    }

    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    const matched = parsed.recommendations
      .map((rec: { title: string; reason: string }) => {
        const game = games.find((g) => g.title.toLowerCase() === rec.title.toLowerCase());
        return game ? { ...game, aiReason: rec.reason } : null;
      })
      .filter(Boolean);

    // Persist recommendations for signed-in users
    const session = await auth();
    if (session?.user) {
      for (const m of matched) {
        await prisma.recommendation.upsert({
          where: { userId_gameId: { userId: session.user.id, gameId: m.id } },
          update: { reason: m.aiReason, score: 0.9 },
          create: { userId: session.user.id, gameId: m.id, reason: m.aiReason, score: 0.9 },
        });
      }
    }

    return { success: true, recommendations: matched };
  } catch {
    return { error: "Couldn't parse AI response. Please try rephrasing your request." };
  }
}
