"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuCircleCheck, LuCircleAlert, LuLoader, LuSend } from "react-icons/lu";
import { company, offices } from "@/data/site";
import useClock from "@/hooks/useClock";

function Field({
  label,
  error,
  children,
  num,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  num: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center gap-3">
        <span className="label-mono text-cobalt">{num}</span>
        <span className="label-mono text-ink/70">— {label}</span>
      </div>
      <div className="mt-2">{children}</div>
      {error && <div className="mt-1 text-xs text-coral">{error}</div>}
    </label>
  );
}

export default function ContactoPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    topic: "Demo",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const t = useClock();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Cuéntanos cómo te llamas.";
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = "Necesitamos un email válido.";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Céntranos un poco más (10+ caracteres).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      await new Promise((res) => setTimeout(res, 1100));
      setStatus("success");
      setForm({ name: "", email: "", company: "", topic: "Demo", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputCls =
    "w-full bg-paper px-3 py-3 text-sm font-mono border border-ink outline-none focus:bg-lime transition placeholder:text-ink/40";

  return (
    <>
      <section className="relative border-b border-ink py-20 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="label-mono text-ink/60">
                — Capítulo 05 / Contacto
              </div>
              <h1 className="mt-3 display-xxl text-[clamp(3rem,9vw,8rem)]">
                Cuéntanos
                <br />
                <span className="italic text-cobalt">tu nube</span>.
              </h1>
            </div>
            <p className="lg:col-span-4 text-base leading-relaxed text-ink/75">
              Te respondemos en menos de 24 horas con una persona que ya ha
              resuelto tu mismo escenario. Sin promesas, sin demo-warmup
              eternas.
            </p>
          </div>
        </div>
      </section>

      <section className="relative border-b border-ink">
        <div className="mx-auto max-w-[1500px] grid gap-0 px-0 lg:grid-cols-12">
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 border-r border-ink p-6 lg:p-12"
            data-testid="contact-form"
          >
            <div className="flex items-center justify-between border-b border-ink/15 pb-3">
              <div className="label-mono text-ink/60">MEMORANDUM Nº 0001</div>
              <div className="label-mono text-ink/60">{t}</div>
            </div>
            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              <Field label="Tu nombre" error={errors.name} num="01">
                <input
                  className={inputCls}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  data-testid="contact-name"
                />
              </Field>
              <Field label="Email corporativo" error={errors.email} num="02">
                <input
                  type="email"
                  className={inputCls}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="ada@empresa.com"
                  data-testid="contact-email"
                />
              </Field>
              <Field label="Empresa" num="03">
                <input
                  className={inputCls}
                  value={form.company}
                  onChange={(e) =>
                    setForm({ ...form, company: e.target.value })
                  }
                  placeholder="Acme S.A."
                  data-testid="contact-company"
                />
              </Field>
              <Field label="¿De qué quieres hablar?" num="04">
                <select
                  className={inputCls}
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  data-testid="contact-topic"
                >
                  {[
                    "Demo",
                    "FinOps",
                    "Observabilidad",
                    "Seguridad",
                    "Carreras",
                    "Otro",
                  ].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Mensaje" error={errors.message} num="05">
                  <textarea
                    rows={5}
                    className={`${inputCls} resize-none`}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Cuéntanos tu reto cloud…"
                    data-testid="contact-message"
                  />
                </Field>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink/15 pt-6">
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-ed btn-ed--lime disabled:opacity-60"
                data-testid="contact-submit"
                data-cursor="Enviar"
              >
                {status === "loading" ? (
                  <>
                    <LuLoader size={14} className="animate-spin" /> Enviando…
                  </>
                ) : (
                  <>
                    Enviar memorandum <LuSend size={14} />
                  </>
                )}
              </button>
              <span className="label-mono text-ink/60">
                RESP. EN &lt; 24H HÁBILES
              </span>
            </div>
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-start gap-2 border border-cobalt bg-cobalt text-white px-4 py-3 text-sm"
                  data-testid="contact-success"
                >
                  <LuCircleCheck size={16} className="mt-0.5" />
                  <span>
                    ¡Recibido! Te escribimos al email indicado lo antes posible.
                  </span>
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-start gap-2 border border-coral bg-coral text-white px-4 py-3 text-sm"
                  data-testid="contact-error"
                >
                  <LuCircleAlert size={16} className="mt-0.5" />
                  <span>Algo no fue como esperaba. Vuelve a intentarlo.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
          <aside className="lg:col-span-4 p-6 lg:p-12 space-y-8 bg-cream">
            <div>
              <div className="label-mono text-ink/60">— Directo</div>
              <div className="mt-3 font-display text-3xl">{company.email}</div>
              <div className="mt-1 text-sm text-ink/70">{company.phone}</div>
            </div>
            <div>
              <div className="label-mono text-ink/60">— Sedes</div>
              <ul className="mt-3 space-y-3 text-sm">
                {offices.map((o) => (
                  <li key={o.id}>
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-xl">{o.city}</span>
                      <span className="label-mono text-ink/55">{o.role}</span>
                    </div>
                    <div className="text-xs text-ink/70">{o.address}</div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
