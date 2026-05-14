"use client";

import { motion } from "framer-motion";
import * as Icons from "react-icons/lu";
import { services } from "@/data/site";
import ContactCta from "@/components/sections/ContactCta";

export default function ServiciosPage() {
  return (
    <>
      <section className="relative border-b border-ink bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="label-mono text-ink/60">
                — Capítulo 01 / Servicios
              </div>
              <h1 className="mt-3 display-xxl text-[clamp(3rem,9vw,8rem)]">
                La plataforma,
                <br />
                <span className="italic text-cobalt">de cabo a rabo</span>.
              </h1>
            </div>
            <p className="lg:col-span-4 text-base leading-relaxed text-ink/75">
              Seis módulos que conviven. Empieza por uno; activa el resto cuando
              tu equipo esté listo. Sin migraciones, sin nuevos paneles, sin
              nuevos contratos.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-ink">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          {services.map((s, i) => {
            const Icon =
              (
                Icons as Record<
                  string,
                  React.ComponentType<{ size?: number; strokeWidth?: number }>
                >
              )[s.icon] || Icons.LuCloud;
            const reverse = i % 2 === 1;
            return (
              <motion.article
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`grid gap-8 border-t border-ink/15 py-12 lg:grid-cols-12 lg:gap-12 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
                data-testid={`service-detail-${s.id}`}
              >
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-4">
                    <span className="num-tag italic text-[10rem] leading-none text-ink/12 group-hover:text-cobalt">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="-mt-6 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center border border-ink">
                      <Icon size={20} strokeWidth={1.7} />
                    </span>
                    <span className="label-mono text-ink/60">
                      MÓDULO {s.id.toUpperCase()}
                    </span>
                  </div>
                  <h2 className="mt-3 display-xxl text-[clamp(2.4rem,5vw,4.2rem)]">
                    {s.title}
                  </h2>
                </div>
                <div className="lg:col-span-7">
                  <p className="font-display text-2xl italic leading-snug text-ink">
                    {s.short}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-ink/80">
                    {s.description}
                  </p>
                  <ul className="mt-7 grid gap-2 sm:grid-cols-2">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 border-t border-ink/15 pt-3 text-sm"
                      >
                        <span className="label-mono text-cobalt">+</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
