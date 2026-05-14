"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { testimonials, clients } from "@/data/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const prev = () =>
    setI((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setI((p) => (p + 1) % testimonials.length);

  return (
    <section
      className="relative border-b border-ink bg-cream py-20 lg:py-28"
      data-testid="testimonials-section"
    >
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="label-mono text-ink/60">— 05 / Voces</div>
            <h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)]">
              &ldquo;Ahora <span className="italic text-cobalt">dormimos</span>{" "}
              mejor.&rdquo;
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={prev}
              data-cursor="Anterior"
              className="border border-ink p-2 hover:bg-lime transition"
              aria-label="Anterior"
            >
              <LuChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              data-cursor="Siguiente"
              className="border border-ink p-2 hover:bg-lime transition"
              aria-label="Siguiente"
            >
              <LuChevronRight size={18} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.figure
            key={t.author}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end"
          >
            <blockquote className="lg:col-span-9 font-display italic text-[clamp(2rem,5.5vw,4.8rem)] leading-[1.05] tracking-tightest">
              <span className="text-cobalt">&ldquo;</span>
              {t.quote}
              <span className="text-cobalt">&rdquo;</span>
            </blockquote>
            <figcaption className="lg:col-span-3 lg:border-l lg:border-ink lg:pl-6">
              <div className="label-mono text-ink/60">
                — Testimonio {String(i + 1).padStart(2, "0")} /{" "}
                {String(testimonials.length).padStart(2, "0")}
              </div>
              <div className="mt-2 font-display text-2xl">{t.author}</div>
              <div className="text-sm text-ink/70">{t.role}</div>
              <div className="text-sm font-medium">{t.company}</div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        {/* Selector chips */}
        <div className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((tm, idx) => (
            <button
              key={tm.author}
              onClick={() => setI(idx)}
              className={`flex items-start gap-3 border border-ink p-4 text-left transition-all ${
                i === idx ? "bg-ink text-paper" : "bg-paper hover:bg-lime"
              }`}
              data-testid={`testimonial-${idx}`}
              data-cursor={tm.company}
            >
              <span className="num-tag text-2xl italic">0{idx + 1}</span>
              <div>
                <div className="font-medium text-sm leading-tight">
                  {tm.author}
                </div>
                <div className="text-xs opacity-80">{tm.company}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Client marquee */}
        <div className="mt-16 border-y border-ink overflow-hidden">
          <div className="marquee-track gap-12 py-5 whitespace-nowrap">
            {[...clients, ...clients, ...clients].map((c, idx) => (
              <span
                key={idx}
                className="font-display text-2xl tracking-tight flex items-center gap-3"
              >
                {c}
                <span className="h-1.5 w-1.5 bg-cobalt" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
