// src/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";

export default function Navbar({ session }: { session: Session | null }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const user = session?.user;
  const initials = user?.name
    ? user.name.slice(0, 2).toUpperCase()
    : user?.email?.slice(0, 2).toUpperCase() ?? "U";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 h-[60px] z-50 flex items-center transition-colors ${
          scrolled ? "bg-bg/90 backdrop-blur-xl border-b border-white/10" : ""
        }`}
      >
        <div className="w-full max-w-6xl mx-auto px-6 flex items-center gap-8">
          <Link href="/" className="font-display text-xl tracking-wider select-none">
            NEXUS<span className="text-violet">PLAY</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 flex-1">
            <Link href="/" className="px-3 py-1.5 rounded-md text-sm text-t2 hover:text-t1 hover:bg-white/5 transition">
              Home
            </Link>
            <Link href="/search" className="px-3 py-1.5 rounded-md text-sm text-t2 hover:text-t1 hover:bg-white/5 transition">
              Discover
            </Link>
            <Link href="/mobile-games" className="px-3 py-1.5 rounded-md text-sm text-t2 hover:text-t1 hover:bg-white/5 transition">
              Mobile Games
            </Link>
            {user && (
              <Link href="/account/wishlist" className="px-3 py-1.5 rounded-md text-sm text-t2 hover:text-t1 hover:bg-white/5 transition">
                Wishlist
              </Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-3 ml-auto">
            {user ? (
              <>
                {user.role === "ADMIN" && (
                  <Link href="/admin" className="badge bg-red/15 text-red border-red/30">
                    Admin
                  </Link>
                )}
                <Link
                  href="/account"
                  className="w-8 h-8 rounded-full bg-violet flex items-center justify-center text-[11px] font-bold border-2 border-violet/40 hover:border-cyan transition"
                  title={user.email ?? ""}
                >
                  {initials}
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-xs px-3 py-1.5 rounded-md border border-white/10 text-t2 hover:text-t1 hover:border-violet/40 transition"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/auth/signin"
                className="text-xs px-4 py-2 rounded-md border border-white/10 text-t2 hover:text-t1 hover:border-violet/40 transition"
              >
                Sign in
              </Link>
            )}
          </div>

          <button
            className="md:hidden ml-auto text-xl"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed top-[60px] left-0 right-0 bg-bg/95 backdrop-blur-xl border-b border-white/10 z-40 flex flex-col gap-1 p-4 md:hidden">
          <Link href="/" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm">Home</Link>
          <Link href="/search" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm">Discover</Link>
          <Link href="/mobile-games" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm">Mobile Games</Link>
          {user ? (
            <>
              <Link href="/account" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm">My Account</Link>
              <Link href="/account/wishlist" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm">Wishlist</Link>
              {user.role === "ADMIN" && (
                <Link href="/admin" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm text-red">Admin Dashboard</Link>
              )}
              <button onClick={() => signOut({ callbackUrl: "/" })} className="px-3 py-2 rounded-md text-sm text-left">Sign out</button>
            </>
          ) : (
            <Link href="/auth/signin" onClick={() => setDrawerOpen(false)} className="px-3 py-2 rounded-md text-sm">Sign in</Link>
          )}
        </div>
      )}
    </>
  );
}
