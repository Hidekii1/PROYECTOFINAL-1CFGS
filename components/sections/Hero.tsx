"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import useClock from "@/hooks/useClock";

export default function Hero() {
	const time = useClock();
	return (
		<section
			className="relative isolate border-b border-ink flex flex-col min-h-[calc(100vh-5rem)]"
			data-testid="hero-section"
		>
			{/* Top metadata strip */}
			<div className="border-b border-ink/15 bg-paper shrink-0">
				<div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 lg:px-8 py-3">
					<div className="label-mono text-ink/70">
						Nº 001 · EDICIÓN 2026 · IMPRESO EN MADRID
					</div>
					<div className="hidden sm:flex items-center gap-3 label-mono text-ink/70">
						<span className="flex h-2 w-2 bg-cobalt" /> CLOUD RESOURCE
						MANAGEMENT
					</div>
					<div className="label-mono text-ink/70">40°25′36″N · 03°41′31″W</div>
				</div>
			</div>

			<div className="relative mx-auto flex-1 flex flex-col w-full max-w-[1500px] px-4 lg:px-8">
				{/* Headline */}
				<div className="relative flex-1 flex flex-col items-center justify-center text-center gap-6 py-12 lg:py-20">
					<div className="relative z-10 flex flex-col items-center">
						<motion.h1
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
							className="display-xl text-[clamp(2.8rem,8vw,6.5rem)] leading-none"
						>
							El núcleo operativo de <br />
							<span className="italic text-cobalt">Cloudium Labs</span>.
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.4 }}
							className="mt-7 max-w-xl mx-auto text-lg leading-relaxed text-ink/80"
						>
							Diseñando el futuro del software empresarial en la nube. Conecta
							con nuestros 5 hubs y descubre nuestras oportunidades.
						</motion.p>

						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.6, delay: 0.7 }}
							className="mt-9 flex flex-wrap justify-center items-center gap-3"
						>
							<Link
								href="/login"
								data-cursor="Iniciar Sesión"
								className="btn-ed btn-ed--lime"
								data-testid="hero-cta-primary"
							>
								[ Iniciar Sesión ]
							</Link>
							<Link
								href="/carreras"
								data-cursor="Unirme al equipo"
								className="btn-ed btn-ed--ghost"
								data-testid="hero-cta-secondary"
							>
								[ Unirme al equipo ]
							</Link>
						</motion.div>
					</div>
				</div>

				{/* Bottom status bar */}
				<div className="mt-auto grid gap-0 border-t border-ink grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
					{[
						{ k: "Sede central", v: "Madrid" },
						{ k: "En activo desde", v: "Marzo 2017" },
						{ k: "Hora local", v: time, mono: true },
						{ k: "Estado de la nube", v: "Operativo", dot: true },
					].map((s, i) => {
						const borderClasses = [
							"border-b sm:border-r lg:border-b-0",
							"border-b lg:border-b-0 lg:border-r",
							"border-b sm:border-b-0 sm:border-r",
							""
						];
						return (
							<div
								key={s.k}
								className={`relative px-5 py-5 border-ink ${borderClasses[i]}`}
							>
								<div className="label-mono text-ink/55">— {s.k}</div>
								<div
									className={`mt-1 flex items-center gap-2 ${s.mono ? "font-mono" : "font-display"} text-2xl`}
								>
									{s.dot && <span className="h-2 w-2 bg-cobalt animate-blink" />}{" "}
									{s.v}
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
