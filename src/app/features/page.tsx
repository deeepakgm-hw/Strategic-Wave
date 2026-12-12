import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/marketing.css";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { MarketingRevealObserver } from "@/components/marketing/MarketingRevealObserver";

export const metadata: Metadata = {
  title: "Platform Features — StrategicWave by Halfwave Platforms",
  description:
    "Explore the six StrategicWave modules: WavePass, WaveRewards, WaveConnect, WaveNotify, WaveInsights, and WaveGrowth.",
};

const MODULES = [
  {
    code: "WAVE / 01",
    symbol: "▣",
    name: "WavePass",
    status: "Planned",
    summary:
      "Your brand, in their wallet. Digital membership cards for Apple Wallet and Google Wallet with live loyalty details.",
    details: [
      "Branded digital passes for Apple Wallet and Google Wallet",
      "QR-based customer identification at checkout",
      "Pass updates when eligible rewards change",
    ],
  },
  {
    code: "WAVE / 02",
    symbol: "✳",
    name: "WaveRewards",
    status: "In Foundation",
    summary:
      "Points, stamps, tiers and special offers. Build a reward programme that fits the way your business works.",
    details: [
      "Auditable points ledger and idempotent transaction tracking",
      "Configurable reward rules for cafés and coffee shops",
      "Clear redemption tracking inside your business console",
    ],
  },
  {
    code: "WAVE / 03",
    symbol: "↔",
    name: "WaveConnect",
    status: "Planned",
    summary:
      "Connect supported billing and POS systems to record eligible purchases and award rewards with less manual effort.",
    details: [
      "Designed for independent café billing and POS workflows",
      "Idempotent event ingestion to prevent duplicate credits",
      "Tenant-isolated API architecture",
    ],
  },
  {
    code: "WAVE / 04",
    symbol: "◉",
    name: "WaveNotify",
    status: "Planned",
    summary:
      "Send timely, relevant updates — from reward reminders to thoughtful offers — with customer preferences at the centre.",
    details: [
      "Permission-based customer communication",
      "Reward unlock and milestone notifications",
      "Respectful frequency and opt-in controls",
    ],
  },
  {
    code: "WAVE / 05",
    symbol: "⌁",
    name: "WaveInsights",
    status: "In Foundation",
    summary:
      "Understand enrolments, repeat visits, redemptions and campaign performance through a clear business dashboard.",
    details: [
      "Overview of members, points issued, and rewards redeemed",
      "Customer activity and recent transaction visibility",
      "Multi-tenant business console with role-based access",
    ],
  },
  {
    code: "WAVE / 06",
    symbol: "↗",
    name: "WaveGrowth",
    status: "Planned",
    summary:
      "Turn customer understanding into action with practical segments, campaign tools and smarter retention workflows.",
    details: [
      "Practical customer segmentation for repeat visits",
      "Targeted retention campaigns for local businesses",
      "Built for independent cafés and coffee shops first",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="sw-marketing">
      <a className="skip" href="#top">
        Skip to content
      </a>
      <div className="noise" />
      <MarketingNav />
      <MarketingRevealObserver />

      <main id="top">
        <section className="solution" style={{ paddingTop: "clamp(70px, 8vw, 110px)" }}>
          <div className="wrap">
            <div className="section-top reveal in">
              <div>
                <div className="section-index mono">
                  02 / One connected platform
                </div>
                <h2>
                  Six modules.
                  <br />
                  Built for the next visit.
                </h2>
              </div>
              <p className="section-intro">
                StrategicWave is being built as a modular platform for
                independent cafés, coffee shops, and local businesses.
              </p>
            </div>

            <div className="solution-grid reveal in">
              {MODULES.map((mod) => (
                <article className="feature" key={mod.code}>
                  <div className="symbol">{mod.symbol}</div>
                  <span className="num mono">
                    {mod.code} · {mod.status}
                  </span>
                  <h3>{mod.name}</h3>
                  <p style={{ marginBottom: "18px" }}>{mod.summary}</p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      borderTop: "1px solid rgba(255,255,255,0.1)",
                      paddingTop: "14px",
                      display: "grid",
                      gap: "8px",
                      fontSize: "12px",
                      color: "#c1cec4",
                    }}
                  >
                    {mod.details.map((item) => (
                      <li key={item}>↗ {item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="wrap cta-inner">
            <div>
              <div className="mono">Ready to set up your business?</div>
              <h2>
                Start with your
                <br />
                business console.
              </h2>
            </div>
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link className="btn" href="/register">
                Create business account <span>↗</span>
              </Link>
              <Link
                className="btn"
                href="/contact"
                style={{
                  background: "transparent",
                  color: "var(--forest)",
                  border: "1px solid var(--forest)",
                }}
              >
                Talk to us <span>↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
