"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import {
	FiAlertCircle,
	FiArrowRight,
	FiBriefcase,
	FiCheckCircle,
	FiHash,
	FiLoader,
} from "react-icons/fi";
import { transferirEmpleado } from "@/app/actions/intranet";

// ─── Types ────────────────────────────────────────────────────────────────────

type Feedback = { type: "success" | "error"; message: string } | null;

// ─── Constants ────────────────────────────────────────────────────────────────

const DEPARTMENTS = [
	{ id: 1, label: "Dirección General" },
	{ id: 2, label: "Ingeniería de Software" },
	{ id: 3, label: "Infraestructura & Cloud" },
	{ id: 4, label: "Producto & Diseño" },
	{ id: 5, label: "Ventas & Comercial" },
	{ id: 6, label: "Marketing & Comunicación" },
	{ id: 7, label: "Recursos Humanos" },
	{ id: 8, label: "Finanzas & Contabilidad" },
	{ id: 9, label: "Operaciones" },
	{ id: 10, label: "Soporte al Cliente" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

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
					<FiCheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
				) : (
					<FiAlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
				)}
				<span>{feedback.message}</span>
			</motion.div>
		</AnimatePresence>
	);
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function TransferForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [feedback, setFeedback] = useState<Feedback>(null);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = (formData: FormData) => {
		setFeedback(null);
		startTransition(async () => {
			const result = await transferirEmpleado(formData);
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
			{/* Header */}
			<div>
				<h3 className="text-base font-semibold text-slate-900 dark:text-white">
					Transferencia de Departamento
				</h3>
				<p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
					Reasigna a un empleado a otro departamento de la organización.
				</p>
			</div>

			{/* Visual flow indicator */}
			<div className="flex items-center gap-3 px-4 py-3 bg-amber-50 dark:bg-amber-900/10 border border-amber-200/60 dark:border-amber-700/30 rounded-xl">
				<div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
					<FiBriefcase className="w-4 h-4 text-amber-600 dark:text-amber-400" />
				</div>
				<div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 font-medium">
					<span>Departamento actual</span>
					<FiArrowRight className="w-3.5 h-3.5" />
					<span>Nuevo departamento</span>
				</div>
			</div>

			{/* Feedback */}
			<FeedbackBanner feedback={feedback} />

			{/* Form */}
			<form ref={formRef} action={handleSubmit} className="space-y-4">
				{/* Employee ID */}
				<div className="flex flex-col gap-1.5">
					<label
						htmlFor="transfer-id_empleado"
						className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
					>
						ID del Empleado
					</label>
					<div className="relative">
						<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
						<input
							id="transfer-id_empleado"
							name="id_empleado"
							type="number"
							min={1}
							placeholder="Ej. 42"
							required
							className="
                w-full pl-10 pr-4 py-2.5 text-sm
                bg-slate-50 dark:bg-slate-800/60
                border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white
                placeholder:text-slate-400
                focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500
                transition-all duration-200
              "
						/>
					</div>
				</div>

				{/* New department select */}
				<div className="flex flex-col gap-1.5">
					<label
						htmlFor="transfer-id_departamento"
						className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
					>
						Nuevo Departamento
					</label>
					<div className="relative">
						<FiBriefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
						<select
							id="transfer-id_departamento"
							name="id_departamento"
							required
							defaultValue=""
							className="
                w-full pl-10 pr-4 py-2.5 text-sm appearance-none
                bg-slate-50 dark:bg-slate-800/60
                border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500
                transition-all duration-200
              "
						>
							<option value="" disabled>
								Selecciona el departamento destino…
							</option>
							{DEPARTMENTS.map((dept) => (
								<option key={dept.id} value={dept.id}>
									{dept.id} — {dept.label}
								</option>
							))}
						</select>
					</div>
				</div>

				{/* Submit */}
				<motion.button
					type="submit"
					disabled={isPending}
					whileTap={{ scale: 0.98 }}
					className="
            w-full flex items-center justify-center gap-2
            px-6 py-2.5 rounded-xl text-sm font-semibold
            bg-amber-500 hover:bg-amber-600 active:bg-amber-700
            text-white shadow-sm shadow-amber-500/20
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
						"Transferir Empleado"
					)}
				</motion.button>
			</form>
		</motion.div>
	);
}
