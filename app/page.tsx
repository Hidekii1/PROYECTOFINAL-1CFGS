import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import OfficesPreview from "@/components/sections/OfficesPreview";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import TeamPreview from "@/components/sections/TeamPreview";
import CareersPreview from "@/components/sections/CareersPreview";
import ContactCta from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <OfficesPreview />
      <Stats />
      <Testimonials />
      <TeamPreview />
      <CareersPreview />
      <ContactCta />
    </>
  );
}
