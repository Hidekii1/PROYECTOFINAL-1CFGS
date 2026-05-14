"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats } from '@/data/site';

function Counter({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1800;
    const easing = (t: number) => 1 - Math.pow(1 - t, 3);
    let raf: number;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setVal(to * easing(t));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString('es-ES', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const patterns = ['bg-paper', 'bg-lime', 'bg-paper', 'bg-cobalt text-white', 'bg-paper', 'bg-ink text-paper'];

export default function Stats() {
  return (
    <section className="relative border-b border-ink py-20 lg:py-28" data-testid="stats-section">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="label-mono text-ink/60">— 03 / Números</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)]">
              Lo que sostiene <span className="italic text-cobalt">la promesa</span>.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base leading-relaxed text-ink/75">
            No hemos crecido rápido. Hemos crecido <em>denso</em>: más personas que conocen su rincón de la nube de cabo a rabo.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className={`${patterns[i % patterns.length]} relative p-7 lg:p-9 overflow-hidden`}
              data-testid={`stat-${i}`}
            >
              <div className="label-mono opacity-60">Nº 0{i + 1}</div>
              <div className="font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.85] tracking-tightest mt-2">
                <Counter to={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm leading-snug opacity-90 max-w-[24ch]">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
