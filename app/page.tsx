import Hero from "@/components/sections/Hero";
import OfficesPreview from "@/components/sections/OfficesPreview";
import Stats from "@/components/sections/Stats";
import TeamPreview from "@/components/sections/TeamPreview";
import CareersPreview from "@/components/sections/CareersPreview";
import ContactCta from "@/components/sections/ContactCta";
import ParallaxWrapper from "@/components/transitions/ParallaxWrapper";

export default function Home() {
  return (
    <ParallaxWrapper>
      {/* El primer hijo (Hero) quedará fijo al fondo y hará el efecto parallax de escalado/fade */}
      <Hero />
      
      {/* El resto de componentes (hijos del 1 en adelante) subirán tapando al Hero */}
      <Stats />
      <OfficesPreview />
      <TeamPreview />
      <CareersPreview />
      <ContactCta />
    </ParallaxWrapper>
  );
}
