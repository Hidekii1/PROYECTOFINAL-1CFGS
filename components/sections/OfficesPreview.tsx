import Link from 'next/link';
import SpainMap from '@/components/map/SpainMap';

export default function OfficesPreview() {
  return (
    <section className="relative border-b border-ink py-20 lg:py-28" data-testid="offices-preview-section">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <div className="label-mono text-ink/60">— 04 / Geografía</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)]">
              Cinco ciudades.<br />
              <span className="italic text-cobalt">Una conversación</span>.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75">
              Coordinamos producto, soporte e ingeniería entre Madrid, Barcelona, Valencia, Sevilla y Bilbao. Pasa el cursor por cada marca para descubrir su rol.
            </p>
            <Link href="/sedes" data-cursor="Explorar sedes" className="mt-7 inline-flex items-center gap-2 ed-link text-sm">
              Explorar todas las sedes →
            </Link>
          </div>
          <div className="lg:col-span-7">
            <SpainMap height="h-[460px] sm:h-[560px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
