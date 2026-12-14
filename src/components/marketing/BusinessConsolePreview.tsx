"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Gift,
  LayoutDashboard,
  Megaphone,
  ReceiptText,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Customers", icon: Users, active: false },
  { label: "Loyalty Programmes", icon: Sparkles, active: false },
  { label: "Rewards", icon: Gift, active: false },
  { label: "Transactions", icon: ReceiptText, active: false },
  { label: "Campaigns", icon: Megaphone, active: false },
  { label: "Analytics", icon: BarChart3, active: false },
  { label: "Settings", icon: Settings, active: false },
];

const DEMO_KPIS = [
  { label: "Members", value: "1,248", note: "Illustrative café sample" },
  { label: "Active members", value: "842", note: "Sample 67% active" },
  { label: "Points issued", value: "48,920", note: "Sample ledger total" },
  { label: "Rewards redeemed", value: "386", note: "Sample redemptions" },
];

const DEMO_BARS = [
  { day: "MON", pct: 34 },
  { day: "TUE", pct: 50 },
  { day: "WED", pct: 42 },
  { day: "THU", pct: 66 },
  { day: "FRI", pct: 58 },
  { day: "SAT", pct: 86 },
  { day: "SUN", pct: 74 },
];

const DEMO_TRANSACTIONS = [
  { customer: "Ananya R.", item: "Flat White & Croissant", pts: "+42 pts" },
  { customer: "Rohan M.", item: "Iced Pour Over", pts: "+28 pts" },
  { customer: "Meera K.", item: "Cold Brew + Bagel", pts: "+51 pts" },
];

const DEMO_REWARDS = [
  { name: "Free Artisanal Coffee", count: "142 uses" },
  { name: "₹100 Off Next Order", count: "96 uses" },
  { name: "Complimentary Pastry", count: "71 uses" },
];

export function BusinessConsolePreview() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <section
      id="console"
      className="sw-section sw-section-forest"
      aria-labelledby="console-heading"
    >
      <div className="sw-container">
        <div className="sw-section-header reveal">
          <div>
            <div className="sw-eyebrow text-[#b9f7cf]">
              04 / The business console
            </div>
            <h2 id="console-heading" className="sw-section-heading">
              Know your regulars. Grow with intention.
            </h2>
          </div>
          <div className="space-y-4">
            <p className="sw-section-lead text-[#a5b6aa]">
              A clear business view of the signals that matter: members,
              customer activity, rewards and repeat visits.
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d8ff63] hover:underline"
            >
              <span>Open your own business console</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Framed Product Stage */}
        <div className="reveal rounded-2xl border border-white/15 bg-[#10231c] p-3 shadow-2xl sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#a5b6aa]">
            <span>◈ StrategicWave / Business Console</span>
            <span className="rounded bg-[#183329] px-2.5 py-1 text-[#d8ff63]">
              ● Demo Environment · Sample Data
            </span>
          </div>

          <div className="grid overflow-hidden rounded-xl border border-white/10 bg-[#f2f2e9] text-[#12231c] lg:grid-cols-[220px_1fr]">
            {/* Console Sidebar */}
            <aside
              aria-label="Console preview sidebar"
              className="hidden bg-[#14271e] p-4 text-[#fffef8] lg:flex lg:flex-col lg:justify-between"
            >
              <div>
                <div className="mb-6 px-2 font-display text-base font-bold tracking-[-0.04em]">
                  strategic<span className="text-[#d8ff63]">wave.</span>
                </div>
                <div className="space-y-1">
                  {SIDEBAR_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveTab(item.label)}
                        className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs transition cursor-pointer ${
                          isActive
                            ? "bg-[#183329] font-medium text-[#d8ff63]"
                            : "text-[#a5b6aa] hover:bg-[#183329]/50 hover:text-[#fffef8]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-md border border-white/10 bg-[#0b1713] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-[#92a89a]">
                Tenant Isolated
              </div>
            </aside>

            {/* Console Main */}
            <div className="p-4 sm:p-7">
              {/* Mobile/Tablet Interactive Tab Strip */}
              <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
                {SIDEBAR_ITEMS.slice(0, 5).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveTab(item.label)}
                    className={`shrink-0 rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] transition cursor-pointer ${
                      activeTab === item.label
                        ? "bg-[#0b1713] font-semibold text-[#d8ff63]"
                        : "border border-[#dce4d8] bg-[#fffef8] text-[#4b5e53]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-[#12231c]">
                    Good morning, The Daily Grind.
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#557864]">
                    {activeTab} · Illustrative loyalty pulse · Sample business data
                  </p>
                </div>
                <span className="rounded bg-[#dff3d9] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#2e6b43]">
                  Sample Data
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {DEMO_KPIS.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-[#dce4d8] bg-[#fffef8] p-4"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#5d6f63]">
                      {kpi.label}
                    </span>
                    <strong className="mt-2 block font-display text-2xl font-semibold tracking-[-0.04em] text-[#12231c]">
                      {kpi.value}
                    </strong>
                    <span className="mt-1 block text-[11px] text-[#47705a]">
                      {kpi.note}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-lg border border-[#dce4d8] bg-[#fffef8] p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-sm font-semibold text-[#12231c]">
                      Customer activity (Sample)
                    </h4>
                    <Activity
                      className="h-4 w-4 text-[#2e6b43]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4 flex h-32 items-end gap-2 border-b border-[#e5ebe2] pb-2">
                    {DEMO_BARS.map((bar, idx) => (
                      <div
                        key={bar.day}
                        className="flex h-full flex-1 items-end"
                      >
                        <div
                          className={`w-full rounded-t ${
                            idx % 2 === 0 ? "bg-[#9cd5a6]" : "bg-[#b9ed8e]"
                          }`}
                          style={{ height: `${bar.pct}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[9px] text-[#78887b]">
                    {DEMO_BARS.map((bar) => (
                      <span key={bar.day} className="flex-1 text-center">
                        {bar.day}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="rounded-lg border border-[#dce4d8] bg-[#fffef8] p-4">
                    <h4 className="font-display text-sm font-semibold text-[#12231c]">
                      Recent transactions
                    </h4>
                    <div className="mt-2.5 divide-y divide-[#edf0e9]">
                      {DEMO_TRANSACTIONS.map((tx) => (
                        <div
                          key={tx.customer}
                          className="flex items-center justify-between py-2 text-xs"
                        >
                          <div>
                            <p className="font-medium text-[#12231c]">
                              {tx.customer}
                            </p>
                            <p className="text-[11px] text-[#5d6f63]">
                              {tx.item}
                            </p>
                          </div>
                          <span className="rounded bg-[#dff3d9] px-2 py-0.5 font-mono text-[10px] text-[#2e6b43]">
                            {tx.pts}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#dce4d8] bg-[#fffef8] p-4">
                    <h4 className="font-display text-sm font-semibold text-[#12231c]">
                      Popular rewards
                    </h4>
                    <div className="mt-2 space-y-1.5">
                      {DEMO_REWARDS.map((r) => (
                        <div
                          key={r.name}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-[#12231c]">{r.name}</span>
                          <span className="font-mono text-[10px] text-[#47705a]">
                            {r.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-[#8da396]">
          * Illustrative interface and sample figures. Live business accounts
          start with real tenant-scoped records.
        </p>
      </div>
    </section>
  );
}
