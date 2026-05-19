import CareersPreview from "@/components/sections/CareersPreview";
import ContactCta from "@/components/sections/ContactCta";
import Hero from "@/components/sections/Hero";
import OfficesPreview from "@/components/sections/OfficesPreview";
import Stats from "@/components/sections/Stats";
import TeamPreview from "@/components/sections/TeamPreview";
import ParallaxWrapper from "@/components/transitions/ParallaxWrapper";

export default function Home() {
  return (
    <ParallaxWrapper>
      <Hero />
      <Stats />
      <OfficesPreview />
      <TeamPreview />
      <CareersPreview />
      <ContactCta />
    </ParallaxWrapper>
  );
}
