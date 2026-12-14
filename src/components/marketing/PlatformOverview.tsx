import { ArrowRight, Layers, ShieldCheck, Wallet } from "lucide-react";

export function PlatformOverview() {
  return (
    <section
      id="platform"
      className="sw-section sw-section-forest"
      aria-labelledby="platform-heading"
    >
      <div className="sw-container">
        <div className="sw-section-header reveal">
          <div>
            <div className="sw-eyebrow text-[#b9f7cf]">
              02 / One connected platform
            </div>
            <h2 id="platform-heading" className="sw-section-heading">
              Everything between the first visit and the next.
            </h2>
          </div>
          <p className="sw-section-lead text-[#a5b6aa]">
            StrategicWave brings digital membership, loyalty rewards, customer
            engagement and business insights into one connected experience.
          </p>
        </div>

        {/* Central Connected Platform Architecture Diagram */}
        <div className="reveal rounded-xl border border-white/15 bg-[#10231c] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d8ff63]">
                Platform Architecture
              </span>
              <p className="mt-1 font-display text-lg font-medium text-[#fffef8]">
                Six modules designed around one auditable loyalty core
              </p>
            </div>
            <span className="rounded border border-white/15 bg-[#183329] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#b9f7cf]">
              Multi-Tenant · Business Isolated
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3 md:items-center">
            <div className="rounded-lg border border-white/10 bg-[#183329] p-5">
              <div className="flex items-center gap-2.5 text-[#d8ff63]">
                <Wallet className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
                  Customer Layer
                </span>
              </div>
              <p className="mt-2.5 font-display text-base font-semibold text-[#fffef8]">
                WavePass &amp; WaveNotify
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#a5b6aa]">
                Branded digital memberships and permission-based reward updates
                designed for everyday mobile access.
              </p>
            </div>

            <div className="relative rounded-lg border border-[#d8ff63]/40 bg-[#0b1713] p-5 text-center">
              <div className="mx-auto grid h-10 w-10 place-items-center rounded-lg bg-[#d8ff63] text-[#0b1713]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-display text-base font-semibold text-[#fffef8]">
                StrategicWave Core
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#a5b6aa]">
                WaveRewards ledger &amp; WaveConnect ingestion — idempotent
                transactions and tenant-isolated member records.
              </p>
              <div className="mt-3 hidden items-center justify-center gap-2 font-mono text-[10px] text-[#b9f7cf] md:flex">
                <span>Passes</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                <span>Ledger</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                <span>Insights</span>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#183329] p-5">
              <div className="flex items-center gap-2.5 text-[#b9f7cf]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
                  Owner Layer
                </span>
              </div>
              <p className="mt-2.5 font-display text-base font-semibold text-[#fffef8]">
                WaveInsights &amp; WaveGrowth
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#a5b6aa]">
                Clear repeat-visit signals, redemption visibility, and practical
                retention workflows for local owners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
