"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { team } from "@/data/site";

export default function TeamPreview() {
	const featured = team.slice(0, 8);
	return (
		<section
			className="relative border-b border-ink py-20 lg:py-28"
			data-testid="team-preview-section"
		>
			<div className="mx-auto max-w-[1500px] px-4 lg:px-8">
				<div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
					<div className="max-w-2xl">
						<div className="label-mono text-ink/60">— Sobre Nosotros</div>
						<h2 className="mt-3 display-xxl text-[clamp(2.6rem,6.5vw,5.5rem)] leading-none">
							Ocho años creando tecnología.
							<br />
							<span className="italic text-cobalt">400 mentes</span> haciéndolo
							posible.
						</h2>
						<p className="mt-6 text-lg leading-relaxed text-ink/80">
							Nos dedicamos al desarrollo de software empresarial avanzado para
							la gestión de recursos en la nube priorizando la calidad técnica.
						</p>
					</div>
				</div>

				<div className="mt-12 grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
					{featured.map((m, i) => (
						<motion.article
							key={m.name}
							initial={{ opacity: 0, y: 14 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-60px" }}
							transition={{ duration: 0.4, delay: i * 0.03 }}
							className="group relative bg-paper overflow-hidden"
							data-testid={`team-card-${i}`}
							data-cursor={m.role}
						>
							<div className="aspect-4/5 relative overflow-hidden">
								<Image
									src={m.image}
									alt={m.name}
									fill
									className="transition-transform duration-500 group-hover:scale-105"
									style={{ objectFit: 'cover', objectPosition: m.imagePosition }}
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
								/>
								<div className="absolute inset-0 bg-linear-to-t from-ink/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
								<div className="absolute top-4 left-4 label-mono text-paper/80 drop-shadow-md">
									{String(i + 1).padStart(3, "0")} /{" "}
									{String(team.length).padStart(3, "0")}
								</div>
							</div>
							<div className="border-t border-ink p-4">
								<div className="font-display text-xl leading-tight">
									{m.name}
								</div>
								<div className="mt-1 text-xs text-ink/70 flex items-center justify-between">
									<span>{m.role}</span>
									<span className="label-mono">{m.city}</span>
								</div>
							</div>
						</motion.article>
					))}
				</div>
			</div>
		</section>
	);
}
