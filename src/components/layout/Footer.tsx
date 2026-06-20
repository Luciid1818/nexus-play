// src/components/layout/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface px-6 py-9 mt-10">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-t3">
          © {new Date().getFullYear()} NexusPlay · Educational portfolio project · No games sold
        </div>
        <div className="text-[11px] font-mono text-t3">
          <span className="text-violet">Next.js 16</span> · PostgreSQL · Prisma · Auth.js · Vercel
        </div>
      </div>
    </footer>
  );
}
