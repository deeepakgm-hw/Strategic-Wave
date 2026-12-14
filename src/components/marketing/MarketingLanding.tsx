import { BusinessConsolePreview } from "./BusinessConsolePreview";
import { FAQSection } from "./FAQSection";
import { FinalCTA } from "./FinalCTA";
import { HeroSection } from "./HeroSection";
import { HowItWorksTimeline } from "./HowItWorksTimeline";
import { MarketingRevealObserver } from "./MarketingRevealObserver";
import { OpportunitySection } from "./OpportunitySection";
import { PlatformOverview } from "./PlatformOverview";
import { ProductModules } from "./ProductModules";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";
import { WalletExperience } from "./WalletExperience";
import { WhyStrategicWave } from "./WhyStrategicWave";

export function MarketingLanding() {
  return (
    <div className="sw-marketing" id="top">
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <SiteNav />
      <MarketingRevealObserver />

      <main id="main-content">
        <HeroSection />
        <OpportunitySection />
        <PlatformOverview />
        <ProductModules />
        <HowItWorksTimeline />
        <BusinessConsolePreview />
        <WalletExperience />
        <WhyStrategicWave />
        <FAQSection />
        <FinalCTA />
      </main>

      <SiteFooter />
    </div>
  );
}
