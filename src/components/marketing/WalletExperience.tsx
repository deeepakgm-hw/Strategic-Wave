"use client";

import { useState } from "react";
import { ArrowUpRight, QrCode, Smartphone } from "lucide-react";

const WALLET_BULLETS = [
  "Branded passes for supported Apple Wallet and Google Wallet experiences",
  "Membership identity and loyalty details",
  "Eligible pass updates when reward information changes",
  "QR-based customer identification at checkout",
];

export function WalletExperience() {
  const [walletPlatform, setWalletPlatform] = useState<"apple" | "google">(
    "apple"
  );

  return (
    <section
      id="wallet"
      className="sw-section sw-section-forest2 overflow-hidden"
      aria-labelledby="wallet-heading"
    >
      <div className="sw-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Phone & Pass Visual */}
        <div
          className="relative flex min-h-[450px] flex-col items-center justify-center reveal"
          aria-label="Illustrative mobile wallet loyalty pass mockup"
        >
          {/* Wallet Preview Switcher */}
          <div
            role="tablist"
            aria-label="Wallet pass preview platform"
            className="relative z-20 mb-5 inline-flex rounded-md border border-white/15 bg-[#0b1713] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={walletPlatform === "apple"}
              onClick={() => setWalletPlatform("apple")}
              className={`rounded px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition cursor-pointer ${
                walletPlatform === "apple"
                  ? "bg-[#d8ff63] font-semibold text-[#0b1713]"
                  : "text-[#a5b6aa] hover:text-[#fffef8]"
              }`}
            >
              Apple Wallet (Planned)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={walletPlatform === "google"}
              onClick={() => setWalletPlatform("google")}
              className={`rounded px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition cursor-pointer ${
                walletPlatform === "google"
                  ? "bg-[#d8ff63] font-semibold text-[#0b1713]"
                  : "text-[#a5b6aa] hover:text-[#fffef8]"
              }`}
            >
              Google Wallet (Planned)
            </button>
          </div>
          {/* Soft Mint/Lime wave motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 440 440"
            fill="none"
            className="pointer-events-none absolute h-[380px] w-[380px] opacity-35 sm:h-[430px] sm:w-[430px]"
          >
            <circle
              cx="220"
              cy="220"
              r="165"
              stroke="#b9f7cf"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle cx="220" cy="220" r="205" stroke="#52705d" strokeWidth="1" />
          </svg>

          <div className="relative z-10 w-[260px] rounded-[34px] border-[6px] border-[#1f362c] bg-[#f2f2e9] p-3.5 text-[#12231c] shadow-2xl">
            <div
              className="mx-auto mb-3 h-4 w-20 rounded-b-xl bg-[#1f362c]"
              aria-hidden="true"
            />
            <div className="mb-3 flex items-center justify-between px-1 font-mono text-[9px] text-[#4b5e53]">
              <span>9:41</span>
              <span className="inline-flex items-center gap-1">
                <Smartphone className="h-3 w-3" aria-hidden="true" />
                PASS
              </span>
            </div>

            <div
              className={`rounded-2xl p-4 transition-colors duration-300 ${
                walletPlatform === "apple"
                  ? "bg-gradient-to-br from-[#d8ff63] via-[#b9f7cf] to-[#87d2a9] text-[#0b1713]"
                  : "bg-[#0b1713] text-[#fffef8] border border-[#d8ff63]/40"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.1em]">
                <span className="font-display text-xs font-bold tracking-[-0.04em]">
                  the daily grind.
                </span>
                <span
                  className={
                    walletPlatform === "google" ? "text-[#d8ff63]" : ""
                  }
                >
                  {walletPlatform === "apple" ? "APPLE WALLET" : "GOOGLE WALLET"}
                </span>
              </div>
              <p className="mt-4 font-display text-lg font-bold leading-tight tracking-[-0.04em]">
                MEMBER REWARDS
              </p>
              <div
                className={`mt-5 flex items-end justify-between border-t pt-2.5 ${
                  walletPlatform === "apple"
                    ? "border-[#0b1713]/15"
                    : "border-white/15"
                }`}
              >
                <div>
                  <span
                    className={`block font-mono text-[8px] uppercase ${
                      walletPlatform === "apple"
                        ? "text-[#183329]"
                        : "text-[#a5b6aa]"
                    }`}
                  >
                    Balance
                  </span>
                  <strong className="font-display text-xl font-bold">
                    420 PTS
                  </strong>
                </div>
                <div className="grid h-9 w-9 place-items-center rounded bg-[#fffef8] text-[#0b1713]">
                  <QrCode className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 px-1">
              <div className="flex justify-between border-b border-[#12231c]/10 pb-2 text-xs">
                <span className="text-[#4b5e53]">Points balance</span>
                <strong className="font-display">420 PTS</strong>
              </div>
              <div className="flex justify-between border-b border-[#12231c]/10 pb-2 text-xs">
                <span className="text-[#4b5e53]">Next reward</span>
                <strong className="font-display">₹100 OFF</strong>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1 rounded-md bg-[#183329] py-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#d8ff63]">
              <span>View rewards</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </div>
            <p className="mt-2 text-center font-mono text-[8px] uppercase tracking-[0.08em] text-[#5d6f63]">
              Illustrative sample · QR for display
            </p>
          </div>
        </div>

        {/* Copy */}
        <div className="reveal">
          <div className="sw-eyebrow text-[#b9f7cf]">
            <span className="sw-pulse" aria-hidden="true" />
            05 / A place in their pocket
          </div>
          <h2 id="wallet-heading" className="sw-section-heading">
            Their membership. Always within reach.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#a5b6aa]">
            Give customers a branded digital pass they can keep on their phone
            and use to access their membership and loyalty details.
          </p>

          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {WALLET_BULLETS.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 py-3.5 text-sm text-[#dce6de]"
              >
                <span
                  className="mt-0.5 font-mono text-xs text-[#d8ff63]"
                  aria-hidden="true"
                >
                  ↗
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8da396]">
            WavePass capability · Planned for upcoming release
          </p>
        </div>
      </div>
    </section>
  );
}
