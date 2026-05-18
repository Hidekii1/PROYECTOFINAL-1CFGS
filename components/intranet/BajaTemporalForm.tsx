"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import {
	FiAlertCircle,
	FiCheckCircle,
	FiClock,
	FiHash,
	FiLoader,
} from "react-icons/fi";
import { bajaTemporal } from "@/app/actions/intranet";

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

export default function BajaTemporalForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [feedback, setFeedback] = useState<Feedback>(null);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = (formData: FormData) => {
		setFeedback(null);
		startTransition(async () => {
			const result = await bajaTemporal(formData);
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
					Baja Temporal
				</h3>
				<p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
					Aplica una baja temporal al empleado. Se bloqueará su acceso y se
					liberarán sus proyectos.
				</p>
			</div>

			<div className="flex items-start gap-3 px-4 py-3 bg-orange-50 dark:bg-orange-900/10 border border-orange-200/60 dark:border-orange-700/30 rounded-xl">
				<FiClock className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
				<p className="text-xs text-orange-700 dark:text-orange-400 font-medium">
					La cuenta del empleado será bloqueada temporalmente. Puede
					reactivarse posteriormente.
				</p>
			</div>

			<FeedbackBanner feedback={feedback} />

			<form ref={formRef} action={handleSubmit} className="space-y-4">
				<div className="flex flex-col gap-1.5">
					<label
						htmlFor="baja-id_empleado"
						className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
					>
						ID del Empleado
					</label>
					<div className="relative">
						<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
						<input
							id="baja-id_empleado"
							name="id_empleado"
							type="number"
							min={1}
							placeholder="Ej. 15"
							required
							className="
                w-full pl-10 pr-4 py-2.5 text-sm
                bg-slate-50 dark:bg-slate-800/60
                border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white
                placeholder:text-slate-400
                focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500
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
            bg-orange-500 hover:bg-orange-600 active:bg-orange-700
            text-white shadow-sm shadow-orange-500/20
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
						"Aplicar Baja Temporal"
					)}
				</motion.button>
			</form>
		</motion.div>
	);
}
