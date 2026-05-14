"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "react-icons/lu";
import { services } from "@/data/site";

const toneFor = (i: number) => {
  const tones = [
    "block-card",
    "block-card-cobalt",
    "block-card",
    "block-card-coral",
    "block-card",
    "block-card-ink",
  ];
  return tones[i % tones.length];
};

export default function Services({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className="relative border-b border-ink py-20 lg:py-28"
      data-testid="services-section"
    >
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        {/* Section header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="label-mono text-ink/60">— 02 / Plataforma</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)]">
              Seis módulos.
              <br />
              <span className="italic text-cobalt">Una sola gramática</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ink/75">
              Cada módulo funciona en solitario. Juntos, conviven sin solapes ni
              dobles facturas. Así reducimos a la mitad el tiempo entre
              &quot;qué pasa&quot; y &quot;cómo lo arreglo&quot;.
            </p>
            {!compact && (
              <Link
                href="/servicios"
                data-cursor="Ver detalle"
                className="mt-5 inline-flex items-center gap-2 ed-link text-sm"
              >
                Ver el catálogo completo →
              </Link>
            )}
          </div>
        </div>

        {/* Grid of service blocks */}
        <div className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon =
              (
                Icons as Record<
                  string,
                  React.ComponentType<{ size?: number; strokeWidth?: number }>
                >
              )[s.icon] || Icons.LuCloud;
            const tone = toneFor(i);
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`${tone} group relative flex h-full flex-col p-7 lg:p-9 transition-colors`}
                data-testid={`service-card-${s.id}`}
                data-cursor="Explorar"
              >
                <div className="flex items-start justify-between">
                  <span className="num-tag italic text-[clamp(2.5rem,5vw,4.5rem)] leading-none">
                    0{i + 1}
                  </span>
                  <Icon size={28} strokeWidth={1.6} />
                </div>
                <h3 className="mt-12 font-display text-3xl leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-85">
                  {s.short}
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-1.5 text-xs opacity-80">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7 flex items-center justify-between">
                  <span className="label-mono opacity-60">
                    MOD/{s.id.toUpperCase()}
                  </span>
                  <span className="label-mono group-hover:translate-x-1 transition-transform">
                    Leer más →
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
