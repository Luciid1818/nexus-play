# NexusPlay — Game Discovery Platform

A full-stack, database-driven game discovery platform built with Next.js 15 (App
Router), TypeScript, Tailwind CSS, Prisma, and Auth.js. Every section of the
site — homepage, game pages, search, wishlist, reviews, admin dashboard — reads
and writes from a real database. There is no `mockData.ts` anywhere.

## What's included

- Dynamic homepage (hero, stats, trending, new releases, top rated, genres, AI CTA)
- Game detail pages at `/games/[slug]` with screenshots, trailers, reviews, wishlist
- Full-text style search & filtering at `/search` (genre, platform, sort)
- Email/password authentication + optional Google OAuth, via Auth.js (NextAuth v5)
- User dashboard at `/account` (profile, wishlist, review history)
- Admin dashboard at `/admin` (manage games, users, reviews) — role-gated
- AI recommendations page at `/recommendations` (optional, needs a Gemini API key)
- Prisma schema with 20 models: users, roles, games, genres, platforms, tags,
  screenshots, trailers, developers, publishers, reviews, wishlist, favorites,
  recommendations, user preferences, activity logs
- Seed script with 25 realistic games, 10 genres, 5 platforms, 18 tags, 6 users

## Prerequisites

1. **Node.js 20+** — https://nodejs.org (download the LTS version)
2. **VS Code** (or any editor) — https://code.visualstudio.com

You do NOT need to install PostgreSQL. This project ships configured for
SQLite so it runs immediately with zero external services. You can switch to
PostgreSQL later (instructions at the bottom).

## Setup — copy and paste these commands in order

Unzip this project, then open the folder in VS Code and open a terminal
(`` Ctrl+` ``):

```bash
# 1. Install all dependencies
npm install

# 2. Create the database tables from the Prisma schema
npx prisma migrate dev --name init

# 3. Fill the database with 25 games, genres, platforms, tags, and 6 users
npm run seed

# 4. Start the development server
npm run dev
```

Then open **http://localhost:3000** in your browser.

`.env.local` is already included with working defaults — you don't need to
create it yourself. It points at a local SQLite file (`dev.db`), which will
be created automatically in step 2.

## Test accounts

```
Admin:
  admin@nexusplay.dev / admin123456

Regular users:
  user1@test.com / password123
  user2@test.com / password123
  user3@test.com / password123
  user4@test.com / password123
  user5@test.com / password123
```

Sign in as the admin to access `/admin` and manage games, users, and reviews.

## Viewing the database directly

```bash
npx prisma studio
```

Opens a visual database browser at **http://localhost:5555** — you can view,
edit, and delete any row in any table here. Adding a game here will make it
appear on the homepage and in search immediately (server components revalidate
every 30–60 seconds, or instantly on next page load after a server action).

## Project structure

```
nexusplay/
├── prisma/
│   ├── schema.prisma      ← 20 database models
│   └── seed.ts             ← seeds 25 games + 6 users
├── src/
│   ├── app/
│   │   ├── page.tsx                    ← homepage (server component, queries DB)
│   │   ├── layout.tsx                  ← root layout (navbar/footer/session)
│   │   ├── globals.css
│   │   ├── games/[slug]/page.tsx       ← game detail page
│   │   ├── search/page.tsx             ← search & filter page
│   │   ├── recommendations/page.tsx    ← AI recommendations
│   │   ├── auth/signin/page.tsx
│   │   ├── auth/signup/page.tsx
│   │   ├── account/page.tsx            ← user dashboard
│   │   ├── account/wishlist/page.tsx
│   │   ├── account/reviews/page.tsx
│   │   ├── admin/page.tsx              ← admin dashboard home
│   │   ├── admin/games/page.tsx        ← add/edit/delete/feature games
│   │   ├── admin/users/page.tsx        ← manage user roles
│   │   ├── admin/reviews/page.tsx      ← moderate reviews
│   │   └── api/auth/[...nextauth]/route.ts
│   ├── components/
│   │   ├── home/        ← Hero, StatsBar, GameRow, GenreGrid, AICta
│   │   ├── games/        ← GameCard, WishlistButton, SearchControls
│   │   ├── reviews/      ← ReviewForm, ReviewList
│   │   ├── admin/        ← AddGameForm, GameRowActions, UserRowActions, ReviewRowActions
│   │   ├── layout/       ← Navbar, Footer
│   │   ├── ui/           ← StarRating, Toaster
│   │   └── providers/    ← SessionProvider
│   ├── lib/
│   │   ├── db.ts                    ← Prisma client singleton
│   │   ├── auth/config.ts           ← Auth.js configuration
│   │   ├── auth/index.ts            ← auth() / signIn() / signOut() exports
│   │   └── actions/                 ← all server actions & queries
│   │       ├── games.ts             (read queries: featured, trending, search, etc.)
│   │       ├── reviews.ts           (create/delete review, recalculates rating)
│   │       ├── wishlist.ts          (toggle wishlist, fetch user wishlist)
│   │       ├── auth.ts              (registerUser)
│   │       ├── admin.ts             (createGame, deleteGame, role management)
│   │       └── recommendations.ts   (Gemini AI integration)
│   └── types/next-auth.d.ts         ← TypeScript session augmentation
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
├── postcss.config.js
├── .env.local      ← pre-filled, ready to use
└── .env.example    ← template for production secrets
```

## How the data flow works

```
Browser  →  Next.js Server Component  →  Prisma Client  →  SQLite/PostgreSQL
                                              ↑
                              Server Actions (forms, buttons) write here too
```

Every page in `src/app/` that fetches data is an `async function` that calls
a function from `src/lib/actions/`, which calls `prisma.something.findMany()`
or similar. Nothing is hardcoded. If you add a game through `/admin/games` or
directly in Prisma Studio, it appears on the live site without any code changes.

## Switching from SQLite to PostgreSQL (optional, for production)

1. Install PostgreSQL or use a hosted provider (Railway, Supabase, Neon, etc.)
2. In `prisma/schema.prisma`, change:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. In `prisma/schema.prisma`, change `UserPreference.favoriteGenres` and
   `favoritePlatforms` from `String` back to `String[]` if you want native
   Postgres arrays (SQLite doesn't support array columns, which is why this
   project uses JSON-encoded strings by default).
4. Update `DATABASE_URL` in `.env.local`:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/nexusplay"
   ```
5. Re-run:
   ```bash
   npx prisma migrate dev --name init
   npm run seed
   ```

## Enabling Google sign-in (optional)

1. Create OAuth credentials at https://console.cloud.google.com/apis/credentials
2. Set authorized redirect URI to `http://localhost:3000/api/auth/callback/google`
3. Add the client ID/secret to `.env.local`:
   ```
   GOOGLE_CLIENT_ID="your-id"
   GOOGLE_CLIENT_SECRET="your-secret"
   ```
4. Restart `npm run dev`. The "Continue with Google" button on the sign-in
   page will now work (it's already wired up — it was just silently disabled
   without these env vars).

## Enabling AI recommendations (optional)

1. Get a free API key at https://aistudio.google.com/apikey
2. Add it to `.env.local`:
   ```
   GEMINI_API_KEY="your-key"
   ```
3. Restart `npm run dev`. Visit `/recommendations` and describe what you like —
   the AI will pick matching games from your actual database catalog.

## Common errors & fixes

| Error | Fix |
|---|---|
| `Cannot find module '@prisma/client'` | Run `npm install`, then `npx prisma generate` |
| `Table 'main.Game' does not exist` | Run `npx prisma migrate dev --name init` |
| Homepage shows no games | Run `npm run seed` |
| Port 3000 already in use | Stop other running dev servers, or run `npm run dev -- -p 3001` |
| `NEXTAUTH_SECRET` warning | Already set in `.env.local` — for production, generate a new one: `openssl rand -base64 32` |

## Deploying to Vercel

1. Push this project to a GitHub repository
2. Import the repo at https://vercel.com/new
3. Add environment variables in the Vercel project settings (use a hosted
   PostgreSQL `DATABASE_URL`, not SQLite — SQLite's local file won't persist
   on Vercel's serverless filesystem)
4. Set the build command to: `prisma generate && prisma migrate deploy && next build`
5. Deploy
