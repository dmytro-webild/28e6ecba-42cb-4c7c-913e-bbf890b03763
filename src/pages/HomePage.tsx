import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import HeroCoast from "@/components/sections/hero/HeroCoast";
import ProblemSection from "@/components/sections/problem/ProblemSection";
import HowWeFixIt from "@/components/sections/features/HowWeFixIt";
import PackagesSection from "@/components/sections/pricing/PackagesSection";
import CarePlansStrip from "@/components/sections/pricing/CarePlansStrip";
import OurProcess from "@/components/sections/process/OurProcess";
import TeamSection from "@/components/sections/team/TeamSection";
import FaqSection from "@/components/sections/faq/FaqSection";
import FinalCtaContact from "@/components/sections/contact/FinalCtaContact";

export default function HomePage() {
  return (
    <>
      <LoaderWordmarkHandoff brand="Coast to Coast Web Design" introDelay={1.2} />

      {/* 1. Hero */}
      <div id="hero" data-webild-section="HeroCoast" data-webild-section-id="HeroCoast-1" data-section="hero" className="relative z-10">
        <HeroCoast />
      </div>

      {/* 2. The Problem */}
      <div id="problem" data-webild-section="ProblemSection" data-webild-section-id="ProblemSection-1" data-section="problem" className="relative z-10">
        <ProblemSection />
      </div>

      {/* 3. How We Fix It */}
      <div id="fix" data-webild-section="HowWeFixIt" data-webild-section-id="HowWeFixIt-1" data-section="services" className="relative z-10">
        <HowWeFixIt />
      </div>

      {/* 4. Packages */}
      <div id="packages" data-webild-section="PackagesSection" data-webild-section-id="PackagesSection-1" data-section="pricing" className="relative z-10">
        <PackagesSection />
      </div>

      {/* 5. Care Plans */}
      <div id="care-plans" data-webild-section="CarePlansStrip" data-webild-section-id="CarePlansStrip-1" data-section="care-plans" className="relative z-10">
        <CarePlansStrip />
      </div>

      {/* 6. Our Process */}
      <div id="process" data-webild-section="OurProcess" data-webild-section-id="OurProcess-1" data-section="process" className="relative z-10">
        <OurProcess />
      </div>

      {/* 7. Team */}
      <div id="team" data-webild-section="TeamSection" data-webild-section-id="TeamSection-1" data-section="team" className="relative z-10">
        <TeamSection />
      </div>

      {/* 8. FAQ */}
      <div id="faq" data-webild-section="FaqSection" data-webild-section-id="FaqSection-1" data-section="faq" className="relative z-10">
        <FaqSection />
      </div>

      {/* 9. Final CTA & Contact Form */}
      <div id="contact" data-webild-section="FinalCtaContact" data-webild-section-id="FinalCtaContact-1" data-section="contact" className="relative z-10">
        <FinalCtaContact />
      </div>
    </>
  );
}
