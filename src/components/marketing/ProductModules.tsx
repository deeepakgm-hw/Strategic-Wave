import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Bell,
  CreditCard,
  LineChart,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const FEATURED_MODULES = [
  {
    code: "WAVE / 01",
    name: "WavePass",
    status: "Planned",
    icon: CreditCard,
    description:
      "Branded digital membership passes for supported Apple Wallet and Google Wallet experiences.",
    previewLabel: "Digital Pass Preview",
    previewItems: [
      { k: "Card Identity", v: "The Local Club" },
      { k: "Checkout ID", v: "QR-based member scan" },
    ],
  },
  {
    code: "WAVE / 02",
    name: "WaveRewards",
    status: "In Foundation",
    icon: Sparkles,
    description:
      "Points, stamps, tiers, discounts and reward rules that fit the business.",
    previewLabel: "Ledger & Rules",
    previewItems: [
      { k: "Tracking", v: "Auditable PointsLedger" },
      { k: "Default Rule", v: "Points per eligible spend" },
    ],
  },
];

const SUPPORTING_MODULES = [
  {
    code: "WAVE / 03",
    name: "WaveConnect",
    status: "Planned",
    icon: ArrowLeftRight,
    description:
      "Connections to supported billing and POS systems so eligible purchases can be recorded and rewards calculated with less manual effort.",
    microLabel: "Supported POS → Idempotent Key",
  },
  {
    code: "WAVE / 04",
    name: "WaveNotify",
    status: "Planned",
    icon: Bell,
    description:
      "Permission-based customer updates, reward reminders and campaigns with consent and preferences at the centre.",
    microLabel: "Opt-in consent · Reward alerts",
  },
  {
    code: "WAVE / 05",
    name: "WaveInsights",
    status: "In Foundation",
    icon: LineChart,
    description:
      "A clear view of enrolments, active members, repeat visits, points, redemptions and campaign performance.",
    microLabel: "Enrolments · Redemptions · Visits",
  },
  {
    code: "WAVE / 06",
    name: "WaveGrowth",
    status: "Planned",
    icon: TrendingUp,
    description:
      "Practical customer segments and retention campaigns that turn customer understanding into action.",
    microLabel: "Segments · Return-visit nudges",
  },
];

export function ProductModules({
  showRoadmapLink = true,
}: {
  showRoadmapLink?: boolean;
}) {
  return (
    <section
      className="sw-section sw-section-forest2 pt-0"
      aria-labelledby="modules-heading"
    >
      <div className="sw-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-12 reveal">
          <div>
            <div className="sw-eyebrow text-[#d8ff63]">Six core modules</div>
            <h3
              id="modules-heading"
              className="mt-3 font-display text-2xl font-medium tracking-[-0.03em] text-[#fffef8] sm:text-3xl"
            >
              Built modularly. Designed to work as one.
            </h3>
          </div>
          {showRoadmapLink && (
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#b9f7cf] hover:text-[#d8ff63]"
            >
              <span>Explore full module roadmap</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="sw-modules-grid reveal">
          {FEATURED_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <article
                key={mod.code}
                className="sw-module-card sw-module-featured"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-[#d8ff63]/30 bg-[#0b1713] text-[#d8ff63]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] tracking-[0.1em] text-[#a5b6aa]">
                        {mod.code}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                          mod.status === "In Foundation"
                            ? "bg-[#d8ff63] text-[#0b1713]"
                            : "border border-white/20 text-[#b9f7cf]"
                        }`}
                      >
                        {mod.status}
                      </span>
                    </div>
                  </div>

                  <h4 className="mt-7 font-display text-2xl font-semibold tracking-[-0.03em] text-[#fffef8] sm:text-3xl">
                    {mod.name}
                  </h4>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#c2cfc5]">
                    {mod.description}
                  </p>
                </div>

                {/* Small UI crop */}
                <div className="mt-7 rounded-lg border border-white/10 bg-[#0b1713] p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8da396]">
                    {mod.previewLabel}
                  </p>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {mod.previewItems.map((item) => (
                      <div
                        key={item.k}
                        className="rounded border border-white/10 bg-[#10231c] px-3 py-2"
                      >
                        <span className="block font-mono text-[9px] uppercase text-[#92a89a]">
                          {item.k}
                        </span>
                        <span className="mt-0.5 block text-xs font-medium text-[#fffef8]">
                          {item.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}

          {SUPPORTING_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <article
                key={mod.code}
                className="sw-module-card sw-module-standard"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#0b1713] text-[#b9f7cf]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[9px] uppercase ${
                        mod.status === "In Foundation"
                          ? "bg-[#d8ff63] text-[#0b1713]"
                          : "border border-white/20 text-[#a5b6aa]"
                      }`}
                    >
                      {mod.status}
                    </span>
                  </div>

                  <p className="mt-6 font-mono text-[10px] tracking-[0.1em] text-[#8da396]">
                    {mod.code}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.03em] text-[#fffef8]">
                    {mod.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#a5b6aa]">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8da396]">
                  {mod.microLabel}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
