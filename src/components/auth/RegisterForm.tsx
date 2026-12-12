"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Eye, EyeOff, Loader2 } from "lucide-react";

type FieldErrors = Record<string, string[]>;

export function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error ?? "Unable to create account.");
        setFieldErrors(json.fieldErrors ?? {});
        setLoading(false);
        return;
      }

      router.push(json.data.redirectTo || "/onboarding");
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
          htmlFor="name"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
        >
          Your Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Aarav Sharma"
          className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
        />
        {fieldErrors.name?.[0] && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.name[0]}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a]"
        >
          Work or Business Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="owner@thedailygrind.in"
          className="w-full rounded-lg border border-[#cad5c8] bg-[#fffef8] px-3.5 py-2.5 text-sm text-[#12231c] placeholder:text-[#87968a] focus:border-[#0b1713] focus:outline-none"
        />
        {fieldErrors.email?.[0] && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
        )}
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
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters, with a letter & number"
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
        {fieldErrors.password?.[0] ? (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.password[0]}</p>
        ) : (
          <p className="mt-1 text-xs text-[#66756a]">
            At least 8 characters including a letter and a number.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0b1713] px-4 py-3 font-mono text-xs uppercase tracking-[0.1em] text-[#d8ff63] transition hover:bg-[#183329] disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating account...
          </>
        ) : (
          <>
            Create account &amp; continue
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>

      <p className="text-center text-sm text-[#5d6f63]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#12231c] underline decoration-[#47705a] underline-offset-4 hover:text-[#183329]"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
