// src/app/auth/signup/page.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerUser } from "@/lib/actions/auth";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");

    setLoading(true);
    const fd = new FormData();
    fd.set("name", name);
    fd.set("email", email);
    fd.set("password", password);

    const res = await registerUser(fd);
    if (res.error) {
      setLoading(false);
      setError(res.error);
      return;
    }

    // Auto sign-in after registration
    const signInRes = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (signInRes?.error) {
      router.push("/auth/signin");
      return;
    }
    router.push("/");
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-60px)] px-4 py-10">
      <div className="w-full max-w-md bg-surface border border-white/10 rounded-xl2 p-9">
        <div className="text-center mb-6">
          <div className="font-display text-xl tracking-wider">
            NEXUS<span className="text-violet">PLAY</span>
          </div>
          <p className="text-xs text-t3 mt-1">Create your account</p>
        </div>

        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full flex items-center justify-center gap-2.5 py-2.5 bg-panel border border-white/10 rounded-md2 text-sm font-medium hover:border-white/20 hover:bg-raised transition mb-3.5"
        >
          Sign up with Google
        </button>

        <div className="flex items-center gap-2.5 my-3.5">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-[11px] text-t3 whitespace-nowrap">or create an account</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3.5">
            <label className="block text-xs text-t2 mb-1.5">Username</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="GamerTag123"
              className="w-full px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/50"
            />
          </div>
          <div className="mb-3.5">
            <label className="block text-xs text-t2 mb-1.5">Email address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/50"
            />
          </div>
          <div className="mb-3.5">
            <label className="block text-xs text-t2 mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/50"
            />
          </div>
          <div className="mb-2">
            <label className="block text-xs text-t2 mb-1.5">Confirm password</label>
            <input
              type="password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat your password"
              className="w-full px-3.5 py-2.5 bg-panel border border-white/10 rounded-sm2 text-sm outline-none focus:border-violet/50"
            />
          </div>
          {error && <div className="text-xs text-red min-h-4 mt-1">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-2.5 rounded-md2 bg-violet font-semibold text-sm hover:bg-violet-light transition disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <div className="text-center text-xs text-t3 mt-4">
          Already registered?{" "}
          <Link href="/auth/signin" className="text-violet hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
