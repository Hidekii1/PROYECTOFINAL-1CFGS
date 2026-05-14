"use client";

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { team, milestones } from '@/data/site';
import ContactCta from '@/components/sections/ContactCta';

export default function EquipoPage() {
  const cities = useMemo(() => ['Todas', ...Array.from(new Set(team.map((t) => t.city)))], []);
  const [city, setCity] = useState('Todas');
  const filtered = team.filter((t) => city === 'Todas' || t.city === city);

  return (
    <>
      <section className="relative border-b border-ink py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="label-mono text-ink/60">— Capítulo 03 / Personas</div>
              <h1 className="mt-3 display-xxl text-[clamp(3rem,9vw,8rem)]">
                Los rostros<br />
                <span className="italic text-cobalt">detrás de la nube</span>.
              </h1>
            </div>
            <p className="lg:col-span-4 text-base leading-relaxed text-ink/75">
              Conoce a algunas de las personas que sostienen Cloudium día a día. Filtra por sede para asomarte a cada equipo.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-ink py-6">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8 flex flex-wrap items-center gap-2">
          <span className="label-mono text-ink/60 mr-2">FILTRAR POR SEDE:</span>
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={`label-mono border border-ink px-3 py-1.5 transition ${
                city === c ? 'bg-ink text-paper' : 'hover:bg-lime'
              }`}
              data-testid={`team-filter-${c}`}
              data-cursor={`Filtrar ${c}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="relative border-b border-ink">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-px border-x border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((m, i) => (
              <motion.article
                key={m.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.025 }}
                className="group bg-paper overflow-hidden"
                data-cursor={m.role}
              >
                <div className="aspect-[4/5] p-6 flex flex-col">
                  <div className="label-mono text-ink/55">{String(i + 1).padStart(3, '0')}</div>
                  <div className="mt-auto font-display italic text-[8rem] leading-[0.8] text-ink/15 transition-colors group-hover:text-cobalt">
                    {m.initials}
                  </div>
                </div>
                <div className="border-t border-ink p-4">
                  <div className="font-display text-xl leading-tight">{m.name}</div>
                  <div className="mt-1 text-xs text-ink/70 flex items-center justify-between">
                    <span>{m.role}</span>
                    <span className="label-mono">{m.city}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative border-b border-ink bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="label-mono text-ink/60">— Cronología</div>
              <h2 className="mt-3 display-xxl text-[clamp(2.4rem,6vw,5rem)]">
                Ocho años<br />
                <span className="italic text-cobalt">contados a mano</span>.
              </h2>
            </div>
          </div>

          <div className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="bg-paper p-6"
              >
                <div className="font-display text-5xl text-cobalt">{m.year}</div>
                <div className="mt-3 font-display text-2xl leading-tight">{m.title}</div>
                <p className="mt-2 text-xs leading-relaxed text-ink/70">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
