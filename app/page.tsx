import Hero from "@/components/sections/Hero";
import OfficesPreview from "@/components/sections/OfficesPreview";
import Stats from "@/components/sections/Stats";
import TeamPreview from "@/components/sections/TeamPreview";
import CareersPreview from "@/components/sections/CareersPreview";
import ContactCta from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <OfficesPreview />
      <TeamPreview />
      <CareersPreview />
      <ContactCta />
    </>
  );
}
