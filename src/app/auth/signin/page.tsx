// src/app/auth/signin/page.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);
    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-60px)] px-4 py-10">
      <div className="w-full max-w-md bg-surface border border-white/10 rounded-xl2 p-9">
        <div className="text-center mb-6">
          <div className="font-display text-xl tracking-wider">
            NEXUS<span className="text-violet">PLAY</span>
          </div>
          <p className="text-xs text-t3 mt-1">Discover your next obsession</p>
        </div>

        <div className="bg-violet/[0.07] border border-violet/[0.18] rounded-sm2 px-3 py-2.5 text-[11px] font-mono text-t2 mb-4 leading-relaxed">
          <strong className="text-violet-light">Demo admin:</strong> admin@nexusplay.dev / admin123456
        </div>

        <button
          onClick={() => signIn("google", { callbackUrl })}
          className="w-full flex items-center justify-center gap-2.5 py-2.5 bg-panel border border-white/10 rounded-md2 text-sm font-medium hover:border-white/20 hover:bg-raised transition mb-3.5"
        >
          Continue with Google
        </button>

        <div className="flex items-center gap-2.5 my-3.5">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-[11px] text-t3 whitespace-nowrap">or sign in with email</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-xs text-t2 mb-1.5" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/50"
            />
          </div>
          <div className="mb-2">
            <label className="block text-xs text-t2 mb-1.5" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/50"
            />
          </div>
          {error && <div className="text-xs text-red min-h-4 mt-1">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-2.5 rounded-md2 bg-violet font-semibold text-sm hover:bg-violet-light transition disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="text-center text-xs text-t3 mt-4">
          No account?{" "}
          <Link href="/auth/signup" className="text-violet hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
