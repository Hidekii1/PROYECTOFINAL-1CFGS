"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { jobs } from '@/data/site';

export default function CareersPreview() {
  const featured = jobs.slice(0, 5);
  return (
    <section className="relative border-b border-ink bg-ink py-20 lg:py-28 text-paper" data-testid="careers-preview-section">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="label-mono text-paper/60">— 07 / Anuncios clasificados</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)]">
              ¿Construyes con <span className="italic text-lime">cariño</span>?
            </h2>
          </div>
          <Link href="/carreras" data-cursor="Ver vacantes" className="hidden sm:inline-flex items-center gap-2 ed-link text-sm text-paper">
            Todas las vacantes →
          </Link>
        </div>

        <div className="mt-12 divide-y divide-paper/15 border-y border-paper/20">
          {featured.map((j, i) => (
            <motion.div
              key={j.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
              data-testid={`job-row-${j.id}`}
              data-cursor="Ver detalle"
            >
              <span className="label-mono text-paper/55 sm:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <div className="sm:col-span-6">
                <h3 className="font-display text-2xl leading-tight">
                  <Link href="/carreras" className="hover:text-lime transition">{j.title}</Link>
                </h3>
                <div className="mt-1 text-xs text-paper/70">{j.team}</div>
              </div>
              <div className="sm:col-span-3 text-xs text-paper/80">{j.city} · {j.remote}</div>
              <div className="sm:col-span-2 flex flex-wrap gap-1.5">
                {j.tags.slice(0, 2).map((t) => (
                  <span key={t} className="label-mono border border-paper/30 px-1.5 py-0.5">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
