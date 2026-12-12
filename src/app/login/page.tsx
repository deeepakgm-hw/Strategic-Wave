import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In — StrategicWave",
  description: "Sign in to your StrategicWave business loyalty console.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#f2f2e9]">
      <div className="hidden lg:flex flex-col justify-between bg-[#0b1713] p-12 text-[#fffef8]">
        <BrandLogo tone="dark" />

        <div className="max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#b9f7cf]">
            <span className="h-2 w-2 rounded-full bg-[#d8ff63]" />
            Business Console
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.05em]">
            Make every visit <span className="text-[#d8ff63]">matter.</span>
          </h1>
          <p className="text-sm leading-relaxed text-[#a5b6aa]">
            Sign in to manage your café or local business loyalty programme,
            track repeat visits, and configure rewards for your regulars.
          </p>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#83968a]">
          StrategicWave · By Halfwave Platforms
        </p>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-12">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="lg:hidden">
            <BrandLogo tone="light" compact />
          </div>
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#47705a] hover:text-[#12231c]"
          >
            ← Back to website
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-12">
          <div className="mb-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#47705a]">
              Welcome back
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-[#12231c]">
              Sign in to your account
            </h2>
          </div>

          <Suspense fallback={<div className="text-sm text-[#5d6f63]">Loading...</div>}>
            <LoginForm />
          </Suspense>
        </div>

        <div className="text-center font-mono text-[10px] uppercase tracking-[0.1em] text-[#87968a]">
          Need help? Contact{" "}
          <a
            href="mailto:strategiccwave@gmail.com"
            className="underline hover:text-[#12231c]"
          >
            strategiccwave@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
