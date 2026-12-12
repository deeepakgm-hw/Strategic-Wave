import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/marketing.css";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingNav } from "@/components/marketing/MarketingNav";

export const metadata: Metadata = {
  title: "Contact — StrategicWave by Halfwave Platforms",
  description:
    "Get in touch with Halfwave Platforms about StrategicWave for your café, coffee shop, or independent business.",
};

export default function ContactPage() {
  return (
    <div className="sw-marketing">
      <a className="skip" href="#top">
        Skip to content
      </a>
      <div className="noise" />
      <MarketingNav />

      <main id="top">
        <section
          className="paper"
          style={{ paddingTop: "clamp(70px, 8vw, 110px)" }}
        >
          <div className="wrap">
            <div className="section-top">
              <div>
                <div className="section-index mono">
                  05 / Early access &amp; partnerships
                </div>
                <h2>
                  Let&apos;s build local
                  <br />
                  loyalty together.
                </h2>
              </div>
              <p className="section-intro">
                Running a café, coffee shop, or independent local business?
                Reach out directly to the Halfwave Platforms team.
              </p>
            </div>

            <div className="problem-cards" style={{ marginTop: "32px" }}>
              <article className="problem">
                <span className="n">01 / EMAIL</span>
                <div>
                  <h3>strategiccwave@gmail.com</h3>
                  <p>
                    For early access, pilot onboarding, and partnership
                    inquiries.
                  </p>
                  <div style={{ marginTop: "18px" }}>
                    <a
                      href="mailto:strategiccwave@gmail.com?subject=StrategicWave%20Early%20Access"
                      className="underlink"
                      style={{ color: "#12231c", borderColor: "#47705a" }}
                    >
                      Send an email ↗
                    </a>
                  </div>
                </div>
              </article>

              <article className="problem">
                <span className="n">02 / PHONE</span>
                <div>
                  <h3>+91 9380362266</h3>
                  <p>
                    Speak directly with our team about bringing StrategicWave to
                    your business.
                  </p>
                  <div style={{ marginTop: "18px" }}>
                    <a
                      href="tel:+919380362266"
                      className="underlink"
                      style={{ color: "#12231c", borderColor: "#47705a" }}
                    >
                      Call now ↗
                    </a>
                  </div>
                </div>
              </article>

              <article className="problem">
                <span className="n">03 / SELF-SERVE</span>
                <div>
                  <h3>Create your workspace</h3>
                  <p>
                    Register as a business owner, complete your café profile,
                    and explore the StrategicWave console.
                  </p>
                  <div style={{ marginTop: "18px" }}>
                    <Link
                      href="/register"
                      className="underlink"
                      style={{ color: "#12231c", borderColor: "#47705a" }}
                    >
                      Get started ↗
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
