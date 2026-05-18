"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import {
	FiAlertCircle,
	FiCheckCircle,
	FiCpu,
	FiHash,
	FiLoader,
	FiMessageSquare,
} from "react-icons/fi";
import { sustitucionHardware } from "@/app/actions/intranet";

type Feedback = { type: "success" | "error"; message: string } | null;

function FeedbackBanner({ feedback }: { feedback: Feedback }) {
	if (!feedback) return null;
	const isSuccess = feedback.type === "success";
	return (
		<AnimatePresence>
			<motion.div
				key={feedback.message}
				initial={{ opacity: 0, y: -8, scale: 0.98 }}
				animate={{ opacity: 1, y: 0, scale: 1 }}
				exit={{ opacity: 0, scale: 0.96 }}
				transition={{ duration: 0.25 }}
				className={`
          flex items-start gap-3 px-4 py-3.5 rounded-xl text-sm font-medium
          ${
						isSuccess
							? "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700/40 text-emerald-800 dark:text-emerald-300"
							: "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700/40 text-red-800 dark:text-red-300"
					}
        `}
			>
				{isSuccess ? (
					<FiCheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
				) : (
					<FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
				)}
				<span>{feedback.message}</span>
			</motion.div>
		</AnimatePresence>
	);
}

export default function SustitucionHardwareForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [feedback, setFeedback] = useState<Feedback>(null);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = (formData: FormData) => {
		setFeedback(null);
		startTransition(async () => {
			const result = await sustitucionHardware(formData);
			setFeedback({
				type: result.success ? "success" : "error",
				message: result.message,
			});
			if (result.success) formRef.current?.reset();
		});
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.35, ease: "easeOut" }}
			className="space-y-5"
		>
			<div>
				<h3 className="text-base font-semibold text-slate-900 dark:text-white">
					Sustitución de Hardware
				</h3>
				<p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
					Sustituye un equipo averiado por otro operativo del stock. Cierra la
					incidencia asociada.
				</p>
			</div>

			<div className="flex items-start gap-3 px-4 py-3 bg-violet-50 dark:bg-violet-900/10 border border-violet-200/60 dark:border-violet-700/30 rounded-xl">
				<FiCpu className="w-4 h-4 mt-0.5 text-violet-500 shrink-0" />
				<p className="text-xs text-violet-700 dark:text-violet-400 font-medium">
					El equipo antiguo pasará a EN_REPARACION y el nuevo será asignado al
					empleado.
				</p>
			</div>

			<FeedbackBanner feedback={feedback} />

			<form ref={formRef} action={handleSubmit} className="space-y-4">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="hw-id_incidencia"
							className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
						>
							ID Incidencia
						</label>
						<div className="relative">
							<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
							<input
								id="hw-id_incidencia"
								name="id_incidencia"
								type="number"
								min={1}
								placeholder="Ej. 3"
								required
								className="
                  w-full pl-10 pr-4 py-2.5 text-sm
                  bg-slate-50 dark:bg-slate-800/60
                  border border-slate-200 dark:border-slate-700
                  rounded-xl text-slate-900 dark:text-white
                  placeholder:text-slate-400
                  focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
                  transition-all duration-200
                "
							/>
						</div>
					</div>

					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="hw-id_empleado"
							className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
						>
							ID Empleado
						</label>
						<div className="relative">
							<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
							<input
								id="hw-id_empleado"
								name="id_empleado"
								type="number"
								min={1}
								placeholder="Ej. 12"
								required
								className="
                  w-full pl-10 pr-4 py-2.5 text-sm
                  bg-slate-50 dark:bg-slate-800/60
                  border border-slate-200 dark:border-slate-700
                  rounded-xl text-slate-900 dark:text-white
                  placeholder:text-slate-400
                  focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
                  transition-all duration-200
                "
							/>
						</div>
					</div>

					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="hw-id_equipo_viejo"
							className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
						>
							ID Equipo Averiado
						</label>
						<div className="relative">
							<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
							<input
								id="hw-id_equipo_viejo"
								name="id_equipo_viejo"
								type="number"
								min={1}
								placeholder="Ej. 7"
								required
								className="
                  w-full pl-10 pr-4 py-2.5 text-sm
                  bg-slate-50 dark:bg-slate-800/60
                  border border-slate-200 dark:border-slate-700
                  rounded-xl text-slate-900 dark:text-white
                  placeholder:text-slate-400
                  focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
                  transition-all duration-200
                "
							/>
						</div>
					</div>

					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="hw-id_equipo_nuevo_stock"
							className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
						>
							ID Equipo Nuevo (Stock)
						</label>
						<div className="relative">
							<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
							<input
								id="hw-id_equipo_nuevo_stock"
								name="id_equipo_nuevo_stock"
								type="number"
								min={1}
								placeholder="Ej. 22"
								required
								className="
                  w-full pl-10 pr-4 py-2.5 text-sm
                  bg-slate-50 dark:bg-slate-800/60
                  border border-slate-200 dark:border-slate-700
                  rounded-xl text-slate-900 dark:text-white
                  placeholder:text-slate-400
                  focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
                  transition-all duration-200
                "
							/>
						</div>
					</div>
				</div>

				<div className="flex flex-col gap-1.5">
					<label
						htmlFor="hw-resolucion"
						className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
					>
						Resolución / Descripción
					</label>
					<div className="relative">
						<FiMessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
						<textarea
							id="hw-resolucion"
							name="resolucion"
							placeholder="Ej. Equipo sustituido por fallo en disco duro"
							required
							rows={3}
							className="
                w-full pl-10 pr-4 py-2.5 text-sm resize-none
                bg-slate-50 dark:bg-slate-800/60
                border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white
                placeholder:text-slate-400
                focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500
                transition-all duration-200
              "
						/>
					</div>
				</div>

				<motion.button
					type="submit"
					disabled={isPending}
					whileTap={{ scale: 0.98 }}
					className="
            w-full flex items-center justify-center gap-2
            px-6 py-2.5 rounded-xl text-sm font-semibold
            bg-violet-600 hover:bg-violet-700 active:bg-violet-800
            text-white shadow-sm shadow-violet-500/20
            disabled:opacity-60 disabled:cursor-not-allowed
            transition-all duration-200
          "
				>
					{isPending ? (
						<>
							<FiLoader className="w-4 h-4 animate-spin" />
							Procesando…
						</>
					) : (
						"Ejecutar Sustitución"
					)}
				</motion.button>
			</form>
		</motion.div>
	);
}
