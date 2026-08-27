import { ClosingCta } from "@/components/marketing/ClosingCta";
import { FAQ } from "@/components/marketing/FAQ";
import { Footer } from "@/components/marketing/Footer";
import { Hero } from "@/components/marketing/Hero";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import { Pricing } from "@/components/marketing/Pricing";
import { SocialProof } from "@/components/marketing/SocialProof";
import { ThemeShowcase } from "@/components/marketing/ThemeShowcase";
import { Verticals } from "@/components/marketing/Verticals";

export default function MarketingPage() {
  return (
    <div className="relative min-h-dvh">
      <MarketingNav />
      <main>
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Verticals />
        <ThemeShowcase />
        <Pricing />
        <FAQ />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
