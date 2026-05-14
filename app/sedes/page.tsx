"use client";

import { motion } from 'framer-motion';
import SpainMap from '@/components/map/SpainMap';
import { offices } from '@/data/site';
import ContactCta from '@/components/sections/ContactCta';

export default function SedesPage() {
  return (
    <>
      <section className="relative border-b border-ink py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="label-mono text-ink/60">— Capítulo 02 / Sedes</div>
              <h1 className="mt-3 display-xxl text-[clamp(3rem,9vw,8rem)]">
                Madrid manda.<br />
                <span className="italic text-cobalt">El norte responde</span>.
              </h1>
            </div>
            <p className="lg:col-span-5 text-base leading-relaxed text-ink/75">
              Desde 2017 hemos crecido por ciudades, no por países. Cada sede tiene su personalidad y su rol — pero hablan el mismo idioma.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-ink py-12">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <SpainMap height="h-[700px]" />
        </div>
      </section>

      <section className="relative border-b border-ink">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((o, i) => (
              <motion.article
                key={o.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="bg-paper p-7 lg:p-9"
                data-testid={`office-detail-${o.id}`}
              >
                <div className="flex items-start justify-between">
                  <span className="num-tag italic text-[clamp(2.5rem,5vw,4.5rem)] leading-none">0{i + 1}</span>
                  <span className="label-mono text-ink/60">{o.timezone}</span>
                </div>
                <h2 className="mt-10 font-display text-4xl leading-none">{o.city}</h2>
                <div className="mt-1 label-mono text-cobalt">{o.role.toUpperCase()}</div>
                <p className="mt-5 text-sm leading-relaxed text-ink/80">{o.highlight}</p>
                <div className="mt-6 border-t border-ink/15 pt-4 text-xs text-ink/70 space-y-1">
                  <div>{o.address}</div>
                  <div className="label-mono">{o.headcount} PERSONAS</div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
