import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, Store } from "lucide-react";
import "@/styles/marketing.css";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteNav } from "@/components/marketing/SiteNav";

export const metadata: Metadata = {
  title: "Contact — StrategicWave by Halfwave Platforms",
  description:
    "Get in touch with Halfwave Platforms about StrategicWave for your café, coffee shop, or independent business.",
};

export default function ContactPage() {
  return (
    <div className="sw-marketing" id="top">
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <SiteNav />

      <main id="main-content">
        <section className="sw-section sw-section-paper">
          <div className="sw-container">
            <div className="sw-section-header">
              <div>
                <div className="sw-eyebrow text-[#47705a]">
                  Early access &amp; partnerships
                </div>
                <h1 className="sw-section-heading">
                  Let&apos;s build local loyalty together.
                </h1>
              </div>
              <p className="sw-section-lead text-[#4b5e53]">
                Running a café, coffee shop, or independent local business?
                Reach out directly to the Halfwave Platforms team or create your
                business workspace right away.
              </p>
            </div>

            <div className="grid gap-6 border-t border-[#12231c]/15 pt-10 lg:grid-cols-3">
              <article className="flex flex-col justify-between rounded-xl border border-[#12231c]/15 bg-[#fffef8] p-7">
                <div>
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#0b1713] text-[#d8ff63]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#47705a]">
                    01 / Email
                  </p>
                  <h2 className="mt-1 break-all font-display text-xl font-semibold text-[#12231c]">
                    strategiccwave@gmail.com
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5e53]">
                    For early access, pilot onboarding, and partnership
                    inquiries.
                  </p>
                </div>
                <a
                  href="mailto:strategiccwave@gmail.com?subject=StrategicWave%20Early%20Access"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#12231c] underline decoration-[#47705a] underline-offset-4 hover:text-[#2e6b43]"
                >
                  <span>Send an email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>

              <article className="flex flex-col justify-between rounded-xl border border-[#12231c]/15 bg-[#fffef8] p-7">
                <div>
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#0b1713] text-[#d8ff63]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#47705a]">
                    02 / Phone
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#12231c]">
                    +91 9380362266
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5e53]">
                    Speak directly with our team about bringing StrategicWave to
                    your business.
                  </p>
                </div>
                <a
                  href="tel:+919380362266"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#12231c] underline decoration-[#47705a] underline-offset-4 hover:text-[#2e6b43]"
                >
                  <span>Call now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>

              <article className="flex flex-col justify-between rounded-xl border border-[#12231c]/15 bg-[#fffef8] p-7">
                <div>
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#0b1713] text-[#d8ff63]">
                    <Store className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#47705a]">
                    03 / Self-Serve
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#12231c]">
                    Create your workspace
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5e53]">
                    Register as a business owner, complete your café profile,
                    and explore the StrategicWave console.
                  </p>
                </div>
                <Link
                  href="/register"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#12231c] underline decoration-[#47705a] underline-offset-4 hover:text-[#2e6b43]"
                >
                  <span>Get started</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
