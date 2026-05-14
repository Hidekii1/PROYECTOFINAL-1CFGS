"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import useClock from '@/hooks/useClock';

const HeroCanvas = dynamic(() => import('@/components/three/HeroCanvas'), { ssr: false });

export default function Hero() {
  const time = useClock();
  return (
    <section className="relative isolate border-b border-ink" data-testid="hero-section">
      {/* Top metadata strip */}
      <div className="border-b border-ink/15 bg-paper">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 lg:px-8 py-3">
          <div className="label-mono text-ink/70">Nº 001 · EDICIÓN 2026 · IMPRESO EN MADRID</div>
          <div className="hidden sm:flex items-center gap-3 label-mono text-ink/70">
            <span className="flex h-2 w-2 bg-cobalt" /> CLOUD RESOURCE MANAGEMENT
          </div>
          <div className="label-mono text-ink/70">40°25′36″N · 03°41′31″W</div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-4 lg:px-8">
        {/* Headline */}
        <div className="relative grid gap-6 pt-12 pb-8 lg:grid-cols-12 lg:pt-20">
          <div className="relative z-10 lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="display-xxl text-[clamp(3.5rem,11vw,9.5rem)]"
            >
              La nube,<br />
              <span className="italic text-cobalt">comprensible</span>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-ink/80"
            >
              Cloudium Labs construye software empresarial para gestionar recursos en la nube. Desde Madrid, con cinco sedes en España y
              <span className="underline decoration-cobalt decoration-2 underline-offset-4"> 412 personas</span> obsesionadas con tu uptime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="/servicios" data-cursor="Ver plataforma" className="btn-ed btn-ed--lime" data-testid="hero-cta-primary">
                Descubrir la plataforma
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
              </Link>
              <Link href="/contacto" data-cursor="Escribirnos" className="btn-ed btn-ed--ghost" data-testid="hero-cta-secondary">
                Hablar con un arquitecto
              </Link>
            </motion.div>
          </div>

          {/* 3D Hero panel */}
          <div className="relative lg:col-span-5">
            <div className="relative h-[440px] sm:h-[520px] lg:h-[600px] border border-ink bg-cream bp-grid overflow-hidden">
              {/* Corner markers */}
              <CornerMarks />
              <HeroCanvas />
              {/* Floating annotations */}
              <div className="absolute left-3 top-3 label-mono text-ink/70 flex items-center gap-2 bg-paper/80 px-2 py-1">
                <span className="flex h-2 w-2 bg-cobalt animate-blink" /> RENDER · LIVE
              </div>
              <div className="absolute right-3 top-3 label-mono text-ink/70 bg-paper/80 px-2 py-1">FIG. 01</div>
              <div className="absolute right-3 bottom-3 label-mono text-ink/70 bg-paper/80 px-2 py-1">MUEVE EL CURSOR →</div>
              <div className="absolute left-3 bottom-3 label-mono text-ink/70 bg-paper/80 px-2 py-1">CLD-SERVER-MK-VIII</div>
            </div>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="grid gap-0 border-t border-ink lg:grid-cols-4">
          {[
            { k: 'Sede central', v: 'Madrid' },
            { k: 'En activo desde', v: 'Marzo 2017' },
            { k: 'Hora local', v: time, mono: true },
            { k: 'Estado de la nube', v: 'Operativo', dot: true },
          ].map((s, i) => (
            <div key={s.k} className={`relative px-5 py-5 ${i < 3 ? 'lg:border-r border-ink' : ''}`}>
              <div className="label-mono text-ink/55">— {s.k}</div>
              <div className={`mt-1 flex items-center gap-2 ${s.mono ? 'font-mono' : 'font-display'} text-2xl`}>
                {s.dot && <span className="h-2 w-2 bg-cobalt animate-blink" />} {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CornerMarks() {
  const stroke = '#0B0B10';
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <g stroke={stroke} strokeWidth="0.6" fill="none">
        <path d="M0 6 L6 6 L6 0" /><path d="M100 6 L94 6 L94 0" />
        <path d="M0 94 L6 94 L6 100" /><path d="M100 94 L94 94 L94 100" />
      </g>
    </svg>
  );
}
