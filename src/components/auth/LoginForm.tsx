"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Eye, EyeOff, Loader2 } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error ?? "Unable to sign in.");
        setLoading(false);
        return;
      }

      const target =
        nextPath && nextPath.startsWith("/")
          ? nextPath
          : json.data.redirectTo || "/dashboard";
      router.push(target);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
        >
          Business Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="owner@yourcafe.com"
          className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
        >
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 pr-10 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5d6f63] hover:text-[#12231c]"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0b1713] px-4 py-3 font-mono text-xs uppercase tracking-[0.1em] text-[#d8ff63] transition hover:bg-[#183329] disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign in to console
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="text-center text-sm text-[#5d6f63]">
        New to StrategicWave?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#12231c] underline decoration-[#47705a] underline-offset-4 hover:text-[#183329]"
        >
          Create a business account
        </Link>
      </p>
    </form>
  );
}
