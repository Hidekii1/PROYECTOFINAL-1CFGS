"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { LuArrowUpRight, LuSearch, LuX } from "react-icons/lu";
import ContactCta from "@/components/sections/ContactCta";
import { jobs } from "@/data/site";

export default function CarrerasPage() {
  const cities = useMemo(
    () => ["Todas", ...Array.from(new Set(jobs.map((j) => j.city)))],
    [],
  );
  const teams = useMemo(
    () => ["Todos", ...Array.from(new Set(jobs.map((j) => j.team)))],
    [],
  );
  const [q, setQ] = useState("");
  const [city, setCity] = useState("Todas");
  const [t, setT] = useState("Todos");
  const [active, setActive] = useState<(typeof jobs)[number] | null>(null);

  const filtered = jobs.filter(
    (j) =>
      (city === "Todas" || j.city === city) &&
      (t === "Todos" || j.team === t) &&
      (q === "" ||
        (j.title + j.tags.join(" ")).toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <>
      <section className="relative border-b border-ink py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="label-mono text-ink/60">
                — Capítulo 04 / Vacantes
              </div>
              <h1 className="mt-3 display-xxl text-[clamp(3rem,9vw,8rem)]">
                Trabaja donde
                <br />
                <span className="italic text-cobalt">se construye</span>.
              </h1>
            </div>
            <p className="lg:col-span-4 text-base leading-relaxed text-ink/75">
              Equipos pequeños, decisiones rápidas, impacto real. Híbrido en
              nuestras sedes o remoto desde España.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-ink py-6">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-1 items-center gap-2 border border-ink bg-paper px-3 py-2">
              <LuSearch size={16} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar por título o tecnología…"
                className="flex-1 bg-transparent outline-none placeholder:text-ink/50 text-sm font-mono"
                data-testid="jobs-search"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => setCity(c)}
                  className={`label-mono border border-ink px-3 py-1.5 transition ${city === c ? "bg-ink text-paper" : "hover:bg-lime"}`}
                  data-testid={`jobs-city-${c}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {teams.map((tm) => (
                <button
                  key={tm}
                  onClick={() => setT(tm)}
                  className={`label-mono border border-ink px-3 py-1.5 transition ${t === tm ? "bg-cobalt text-white" : "hover:bg-lime"}`}
                  data-testid={`jobs-team-${tm}`}
                >
                  {tm}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b border-ink py-2">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-ink/70">
              No hay vacantes con esos filtros.
            </div>
          ) : (
            <div className="divide-y divide-ink/15">
              {filtered.map((j, i) => (
                <button
                  key={j.id}
                  onClick={() => setActive(j)}
                  className="group grid w-full grid-cols-1 gap-3 py-6 text-left sm:grid-cols-12 sm:items-baseline hover:bg-cream/70 transition"
                  data-testid={`job-${j.id}`}
                  data-cursor="Ver detalle"
                >
                  <span className="label-mono text-ink/55 sm:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:col-span-6">
                    <h3 className="font-display text-2xl leading-tight group-hover:text-cobalt transition">
                      {j.title}
                    </h3>
                    <div className="mt-1 text-xs text-ink/70">{j.team}</div>
                  </div>
                  <div className="sm:col-span-3 text-xs text-ink/80">
                    {j.city} · {j.remote}
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap gap-1.5">
                    {j.tags.slice(0, 2).map((tg) => (
                      <span
                        key={tg}
                        className="label-mono border border-ink/40 px-1.5 py-0.5"
                      >
                        {tg}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/70"
            onClick={() => setActive(null)}
            data-testid="job-modal"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl m-0 sm:m-4 border border-ink bg-paper p-7 sm:p-9"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 h-9 w-9 border border-ink flex items-center justify-center hover:bg-coral hover:text-white"
                data-testid="job-modal-close"
              >
                <LuX size={16} />
              </button>
              <div className="label-mono text-cobalt">
                {active.team} · {active.city} · {active.remote}
              </div>
              <h3 className="mt-2 font-display text-4xl leading-tight">
                {active.title}
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="label-mono border border-ink px-2 py-1">
                  {active.level}
                </span>
                <span className="label-mono border border-ink px-2 py-1">
                  {active.type}
                </span>
                {active.tags.map((tg) => (
                  <span
                    key={tg}
                    className="label-mono border border-ink/40 px-2 py-1"
                  >
                    {tg}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ink/80">
                Buscamos una persona curiosa y honesta. Trabajarás con un equipo
                pequeño, autonomía real y caja de herramientas top.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:talento@cloudiumlabs.es?subject=${encodeURIComponent("Aplico a: " + active.title)}`}
                  className="btn-ed btn-ed--lime"
                >
                  Aplicar <LuArrowUpRight size={14} />
                </a>
                <button
                  onClick={() => setActive(null)}
                  className="btn-ed btn-ed--ghost"
                >
                  Seguir mirando
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactCta />
    </>
  );
}
