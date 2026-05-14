"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { team } from '@/data/site';

export default function TeamPreview() {
  const featured = team.slice(0, 8);
  return (
    <section className="relative border-b border-ink py-20 lg:py-28" data-testid="team-preview-section">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="label-mono text-ink/60">— 06 / Personas</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)]">
              412 <span className="italic text-cobalt">Cloudiers</span>.<br />
              Cinco códigos postales.
            </h2>
          </div>
          <Link href="/equipo" data-cursor="Ver equipo" className="hidden sm:inline-flex items-center gap-2 ed-link text-sm">
            Conocer al equipo →
          </Link>
        </div>

        <div className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group relative bg-paper overflow-hidden"
              data-testid={`team-card-${i}`}
              data-cursor={m.role}
            >
              <div className="aspect-[4/5] p-6 flex flex-col">
                <div className="label-mono text-ink/55">{String(i + 1).padStart(3, '0')} / {String(team.length).padStart(3, '0')}</div>
                <div className="mt-auto">
                  <div className="font-display italic text-[8rem] leading-[0.85] text-ink/15 transition-colors group-hover:text-cobalt">
                    {m.initials}
                  </div>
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
  );
}
