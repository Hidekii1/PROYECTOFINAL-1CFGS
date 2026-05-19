"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import { FiAlertCircle, FiCheckCircle, FiLoader } from "react-icons/fi";
import type { ResultadoTransaccion } from "@/types/intranet";

type Feedback = { type: "success" | "error"; message: string } | null;

export interface FieldConfig {
	name: string;
	label: string;
	type?: "text" | "number" | "select" | "textarea";
	placeholder?: string;
	options?: { value: string; label: string }[];
	required?: boolean;
}

export interface GenericTransactionFormProps {
	title: string;
	description: string;
	fields: FieldConfig[];
	action: (formData: FormData) => Promise<ResultadoTransaccion>;
	buttonLabel: string;
	buttonColor: string;
}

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
				className={`flex items-start gap-3 px-4 py-3.5 rounded-xl text-sm font-medium ${
					isSuccess
						? "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700/40 text-emerald-800 dark:text-emerald-300"
						: "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700/40 text-red-800 dark:text-red-300"
				}`}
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

export default function GenericTransactionForm({
	title,
	description,
	fields,
	action,
	buttonLabel,
	buttonColor,
}: GenericTransactionFormProps) {
	const formRef = useRef<HTMLFormElement>(null);
	const [feedback, setFeedback] = useState<Feedback>(null);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = (formData: FormData) => {
		setFeedback(null);
		startTransition(async () => {
			const result = await action(formData);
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
					{title}
				</h3>
				<p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
					{description}
				</p>
			</div>

			<FeedbackBanner feedback={feedback} />

			<form ref={formRef} action={handleSubmit} className="space-y-4">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{fields.map((field) => (
						<div
							key={field.name}
							className={`flex flex-col gap-1.5 ${field.type === "textarea" ? "sm:col-span-2" : ""}`}
						>
							<label
								htmlFor={`form-${field.name}`}
								className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
							>
								{field.label}
							</label>
							{field.type === "select" ? (
								<select
									id={`form-${field.name}`}
									name={field.name}
									required={field.required !== false}
									defaultValue=""
									className="w-full px-4 py-2.5 text-sm appearance-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all duration-200"
								>
									<option value="" disabled>Seleccionar…</option>
									{field.options?.map((opt) => (
										<option key={opt.value} value={opt.value}>{opt.label}</option>
									))}
								</select>
							) : field.type === "textarea" ? (
								<textarea
									id={`form-${field.name}`}
									name={field.name}
									placeholder={field.placeholder}
									required={field.required !== false}
									rows={3}
									className="w-full px-4 py-2.5 text-sm resize-none bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all duration-200"
								/>
							) : (
								<input
									id={`form-${field.name}`}
									name={field.name}
									type={field.type || "text"}
									placeholder={field.placeholder}
									required={field.required !== false}
									min={field.type === "number" ? 1 : undefined}
									className="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all duration-200"
								/>
							)}
						</div>
					))}
				</div>

				<motion.button
					type="submit"
					disabled={isPending}
					whileTap={{ scale: 0.98 }}
					className={`w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 ${buttonColor}`}
				>
					{isPending ? (
						<>
							<FiLoader className="w-4 h-4 animate-spin" />
							Procesando…
						</>
					) : (
						buttonLabel
					)}
				</motion.button>
			</form>
		</motion.div>
	);
}
