"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What is StrategicWave?",
    a: "StrategicWave is a digital loyalty and customer-retention platform by Halfwave Platforms. It is designed for independent businesses to manage digital memberships, reward programmes, supported billing connections, customer communications, and loyalty insights in one place.",
  },
  {
    q: "Which businesses can use StrategicWave?",
    a: "Our initial focus is independent cafés and coffee shops, with an architecture built to support bakeries, restaurants, salons, local retail boutiques, fitness studios, and other repeat-visit local businesses.",
  },
  {
    q: "How do digital membership passes work?",
    a: "Digital membership passes (WavePass, currently planned) are designed so customers can scan a QR code, join your loyalty club, and keep a branded pass on their phone with their member identity and loyalty balance.",
  },
  {
    q: "Does StrategicWave support Apple Wallet and Google Wallet?",
    a: "Support for branded Apple Wallet and Google Wallet passes is part of the planned WavePass module. It is currently in the product roadmap and is not yet live in this foundation milestone.",
  },
  {
    q: "Can StrategicWave connect to my POS or billing system?",
    a: "WaveConnect is our planned integration layer for supported POS and billing systems. Our database foundation already includes business-scoped idempotency keys to prevent duplicate reward credits when supported connections are enabled.",
  },
  {
    q: "How do customers earn and redeem rewards?",
    a: "The WaveRewards data foundation is built on an auditable PointsLedger and idempotent Transaction/Redemption models. Self-serve customer check-in and counter redemption workflows are scheduled for upcoming milestones.",
  },
  {
    q: "Can I send offers and notifications to customers?",
    a: "Permission-based customer notifications (WaveNotify) and retention campaigns (WaveGrowth) are planned modules. Automated messaging and campaign sends are not active in the current milestone.",
  },
  {
    q: "Is StrategicWave available now?",
    a: "The StrategicWave business console foundation—including owner registration, business onboarding, role-based access, tenant isolation, and the overview workspace—is live for early access. Reach out at strategiccwave@gmail.com to join the early conversation.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="sw-section sw-section-forest2"
      aria-labelledby="faq-heading"
    >
      <div className="sw-container">
        <div className="sw-faq-layout">
          <div className="sw-faq-sticky reveal">
            <div className="sw-eyebrow text-[#b9f7cf]">
              07 / Frequently asked questions
            </div>
            <h2 id="faq-heading" className="sw-section-heading">
              Clear answers. No guesswork.
            </h2>
            <p className="sw-section-lead mt-5 text-[#a5b6aa]">
              Everything you need to know about what is available today and what
              is on the StrategicWave roadmap.
            </p>
            <div className="mt-8 rounded-lg border border-white/10 bg-[#183329] p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d8ff63]">
                Still have questions?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#c2cfc5]">
                Talk directly with the Halfwave Platforms team about pilot
                onboarding for your café or local business.
              </p>
              <a
                href="mailto:strategiccwave@gmail.com?subject=StrategicWave%20Question"
                className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.08em] text-[#b9f7cf] underline underline-offset-4 hover:text-[#d8ff63]"
              >
                strategiccwave@gmail.com ↗
              </a>
            </div>
          </div>

          <div className="sw-faq-list reveal">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div key={item.q} className="sw-faq-item">
                <button
                  id={buttonId}
                  type="button"
                  className="sw-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="sw-faq-q">{item.q}</span>
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded border border-white/15 bg-[#183329] text-[#d8ff63]"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-12 text-sm leading-relaxed text-[#c2cfc5]"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
