import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="sw-section sw-section-forest relative overflow-hidden border-t border-white/10"
      aria-labelledby="final-cta-heading"
    >
      {/* Subtle wave motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        fill="none"
        className="pointer-events-none absolute -bottom-16 right-0 h-[320px] w-[720px] opacity-20"
      >
        <path
          d="M50 340C280 340 360 120 620 120C880 120 960 280 1180 220"
          stroke="#d8ff63"
          strokeWidth="1.4"
        />
        <path
          d="M120 380C340 380 420 170 670 170C920 170 980 320 1200 260"
          stroke="#b9f7cf"
          strokeWidth="1"
        />
      </svg>

      <div className="sw-container relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl reveal">
          <div className="sw-eyebrow text-[#d8ff63]">
            08 / Early access &amp; partnerships
          </div>
          <h2 id="final-cta-heading" className="sw-section-heading">
            Make the next visit matter.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a5b6aa]">
            Build a loyalty experience your customers will want to keep — and a
            business relationship worth coming back to.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center reveal">
          <Link href="/contact" className="sw-btn-primary">
            <span>Join the early access conversation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="mailto:strategiccwave@gmail.com?subject=StrategicWave%20Early%20Access"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#b9f7cf] hover:text-[#d8ff63]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>strategiccwave@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
