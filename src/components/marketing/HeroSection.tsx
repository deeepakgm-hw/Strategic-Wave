import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, QrCode, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <>
      <section className="sw-hero" aria-labelledby="hero-heading">
        {/* Subtle architectural gridlines */}
        <div className="sw-hero-gridlines" aria-hidden="true" />
        {/* Restrained abstract wave motif */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          fill="none"
          className="pointer-events-none absolute -right-24 top-0 h-full w-[900px] opacity-20"
        >
          <path
            d="M120 480C320 480 380 180 620 180C860 180 900 380 1160 320"
            stroke="#b9f7cf"
            strokeWidth="1.2"
          />
          <path
            d="M80 540C310 540 390 240 640 240C890 240 930 440 1200 380"
            stroke="#d8ff63"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle cx="620" cy="180" r="5" fill="#d8ff63" />
        </svg>

        <div className="sw-container sw-hero-grid">
          <div>
            <div className="sw-eyebrow text-[#b9f7cf]">
              <span className="sw-pulse" aria-hidden="true" />
              Customer loyalty, reimagined
            </div>

            <h1 id="hero-heading" className="sw-hero-title">
              MAKE <span className="mint">EVERY</span>
              <br />
              VISIT <span className="lime">MATTER.</span>
            </h1>

            <p className="sw-hero-copy">
              Give customers a reason to return. StrategicWave helps local
              businesses build lasting relationships through digital
              memberships, rewards and customer insights.
            </p>

            <div className="sw-hero-ctas">
              <a href="#platform" className="sw-btn-primary">
                <span>Explore the platform</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#how" className="sw-btn-secondary">
                <span>See how it works</span>
              </a>
              <Link
                href="/register"
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#b9f7cf] underline decoration-[#53695d] underline-offset-4 hover:text-[#d8ff63]"
              >
                Create business account ↗
              </Link>
            </div>

            <div className="sw-hero-meta">
              <span>Built for independent businesses</span>
              <span>By Halfwave Platforms</span>
              <span>Cafés · Bakeries · Local Retail</span>
            </div>
          </div>

          {/* Product Visual: Modern smartphone with StrategicWave loyalty pass */}
          <div
            className="sw-hero-stage"
            aria-label="Illustrative StrategicWave digital loyalty pass on a smartphone"
          >
            <div className="sw-callout top-right">
              <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-[#a5b6aa]">
                Visit logged
              </span>
              <strong className="mt-0.5 block font-display text-sm font-semibold text-[#d8ff63]">
                +50 points ↗
              </strong>
            </div>

            <div className="sw-phone-frame">
              <div className="sw-phone-notch" aria-hidden="true" />
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] text-[#4b5e53]">
                <span>9:41</span>
                <span>WALLET PASS</span>
              </div>

              <div className="sw-pass-surface">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em]">
                  <span className="font-display text-sm font-bold tracking-[-0.04em]">
                    strategicwave.
                  </span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#0b1713]/25">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#183329]">
                    The Daily Grind
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold leading-none tracking-[-0.05em]">
                    THE LOCAL CLUB
                  </p>
                </div>

                <div className="mt-7 flex items-end justify-between border-t border-[#0b1713]/15 pt-3">
                  <div>
                    <span className="block font-mono text-[8px] uppercase tracking-[0.1em] text-[#183329]">
                      Member Balance
                    </span>
                    <strong className="font-display text-2xl font-bold tracking-[-0.04em]">
                      420 PTS
                    </strong>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded bg-[#fffef8] text-[#0b1713]">
                    <QrCode className="h-7 w-7" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 px-1">
                <div className="flex items-center justify-between border-b border-[#12231c]/10 pb-2 text-xs">
                  <span className="text-[#4b5e53]">Next milestone</span>
                  <strong className="font-display text-[#12231c]">
                    ₹100 OFF (80 pts away)
                  </strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#4b5e53]">Member status</span>
                  <strong className="font-mono text-[11px] uppercase text-[#2e6b43]">
                    Active · Sample
                  </strong>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 rounded-lg bg-[#0b1713] py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#d8ff63]">
                <span>View club rewards</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <p className="mt-2.5 text-center font-mono text-[8px] uppercase tracking-[0.1em] text-[#5d6f63]">
                Illustrative preview · Sample figures
              </p>
            </div>

            <div className="sw-callout bottom-left">
              <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-[#a5b6aa]">
                Next perk
              </span>
              <strong className="mt-0.5 block font-display text-sm font-semibold text-[#b9f7cf]">
                Reward unlocked ✓
              </strong>
            </div>
          </div>
        </div>
      </section>

      <div className="sw-marquee" aria-hidden="true">
        <div className="sw-marquee-track">
          <span>LOYALTY THAT LIVES IN THEIR WALLET</span>
          <span>✳</span>
          <span>REWARDS THAT BRING THEM BACK</span>
          <span>✳</span>
          <span>BUILT FOR INDEPENDENT CAFÉS &amp; LOCAL BUSINESSES</span>
          <span>✳</span>
          <span>LOYALTY THAT LIVES IN THEIR WALLET</span>
          <span>✳</span>
          <span>REWARDS THAT BRING THEM BACK</span>
          <span>✳</span>
          <span>BUILT FOR INDEPENDENT CAFÉS &amp; LOCAL BUSINESSES</span>
          <span>✳</span>
        </div>
      </div>
    </>
  );
}
