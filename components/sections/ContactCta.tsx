"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ContactCta() {
  return (
    <section
      className="relative border-b border-ink bg-lime py-20 lg:py-28"
      data-testid="contact-cta-section"
    >
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="label-mono text-ink/60">— 08 / Próximo paso</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.8rem,8vw,7.5rem)]">
              Cuéntanos
              <br />
              <span className="italic">tu nube</span>.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-ink/85">
              Te respondemos en menos de 24 horas con un arquitecto que ya ha
              resuelto tu escenario en empresas como la tuya. Sin promesas
              vacías.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contacto" data-cursor="Empezar" className="btn-ed">
                Empezar conversación →
              </Link>
              <a
                href="mailto:hola@cloudiumlabs.es"
                data-cursor="Escribir"
                className="btn-ed btn-ed--ghost"
              >
                hola@cloudiumlabs.es
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
