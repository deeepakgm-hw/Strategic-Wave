import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "@/styles/marketing.css";
import { MarketingRevealObserver } from "@/components/marketing/MarketingRevealObserver";
import { ProductModules } from "@/components/marketing/ProductModules";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteNav } from "@/components/marketing/SiteNav";

export const metadata: Metadata = {
  title: "Platform Features — StrategicWave by Halfwave Platforms",
  description:
    "Explore the six StrategicWave modules: WavePass, WaveRewards, WaveConnect, WaveNotify, WaveInsights, and WaveGrowth.",
};

export default function FeaturesPage() {
  return (
    <div className="sw-marketing" id="top">
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <SiteNav />
      <MarketingRevealObserver />

      <main id="main-content">
        <section className="sw-section sw-section-forest pb-10">
          <div className="sw-container">
            <div className="sw-eyebrow text-[#b9f7cf]">
              02 / One connected platform
            </div>
            <h1 className="sw-section-heading mt-4">
              Six modules. Built for the next visit.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a5b6aa]">
              StrategicWave is being built as a modular platform for independent
              cafés, coffee shops, and local businesses. Below is the accurate
              status of every module across foundation and roadmap.
            </p>
          </div>
        </section>

        <ProductModules showRoadmapLink={false} />

        <section className="sw-section sw-section-paper">
          <div className="sw-container flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="sw-eyebrow text-[#47705a]">
                Ready to get started?
              </div>
              <h2 className="sw-section-heading">
                Open your business console.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="sw-btn-primary">
                <span>Create business account</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded border border-[#12231c]/30 px-5 py-3.5 text-sm font-medium text-[#12231c] hover:border-[#12231c]"
              >
                <span>Talk to our team</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
