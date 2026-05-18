"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import {
	FiAlertCircle,
	FiAlertTriangle,
	FiCheckCircle,
	FiHash,
	FiLoader,
	FiUserMinus,
	FiX,
} from "react-icons/fi";
import { darDeBajaEmpleado } from "@/app/actions/intranet";

// ─── Types ────────────────────────────────────────────────────────────────────

type Feedback = { type: "success" | "error"; message: string } | null;

// ─── Confirmation Modal ───────────────────────────────────────────────────────

function ConfirmModal({
	employeeId,
	onConfirm,
	onCancel,
	isPending,
}: {
	employeeId: string;
	onConfirm: () => void;
	onCancel: () => void;
	isPending: boolean;
}) {
	return (
		<AnimatePresence>
			{/* Backdrop */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
				onClick={onCancel}
			>
				{/* Modal card */}
				<motion.div
					initial={{ opacity: 0, scale: 0.93, y: 12 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.95, y: 8 }}
					transition={{ duration: 0.22, ease: "easeOut" }}
					onClick={(e) => e.stopPropagation()}
					className="
            relative w-full max-w-sm
            bg-white dark:bg-slate-900
            border border-slate-200 dark:border-slate-700
            rounded-2xl shadow-2xl shadow-black/10 p-6
          "
				>
					{/* Close */}
					<button
						onClick={onCancel}
						className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
					>
						<FiX className="w-4 h-4" />
					</button>

					{/* Icon */}
					<div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
						<FiAlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
					</div>

					{/* Content */}
					<h4 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
						Confirmar baja del empleado
					</h4>
					<p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
						Estás a punto de dar de baja al empleado con ID{" "}
						<span className="font-semibold text-slate-800 dark:text-slate-200">
							#{employeeId}
						</span>
						. Esta acción <strong>no se puede deshacer</strong> fácilmente.
					</p>

					{/* Actions */}
					<div className="flex gap-3">
						<button
							onClick={onCancel}
							disabled={isPending}
							className="
                flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold
                bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300
                hover:bg-slate-200 dark:hover:bg-slate-700
                disabled:opacity-50 transition-all duration-200
              "
						>
							Cancelar
						</button>
						<motion.button
							whileTap={{ scale: 0.97 }}
							onClick={onConfirm}
							disabled={isPending}
							className="
                flex-1 flex items-center justify-center gap-2
                px-4 py-2.5 rounded-xl text-sm font-semibold
                bg-red-600 hover:bg-red-700 active:bg-red-800
                text-white shadow-sm shadow-red-500/20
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
								<>
									<FiUserMinus className="w-4 h-4" />
									Confirmar Baja
								</>
							)}
						</motion.button>
					</div>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	);
}

// ─── Feedback banner ──────────────────────────────────────────────────────────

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

export default function TerminateForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [feedback, setFeedback] = useState<Feedback>(null);
	const [isPending, startTransition] = useTransition();

	// Modal state
	const [showModal, setShowModal] = useState(false);
	const [pendingFormData, setPendingFormData] = useState<FormData | null>(null);

	// Step 1: intercept submit → show confirmation modal
	const handlePreSubmit = (formData: FormData) => {
		setPendingFormData(formData);
		setShowModal(true);
	};

	// Step 2: user confirms → execute server action
	const handleConfirm = () => {
		if (!pendingFormData) return;
		const formData = pendingFormData;
		setFeedback(null);
		startTransition(async () => {
			const result = await darDeBajaEmpleado(formData);
			setFeedback({
				type: result.success ? "success" : "error",
				message: result.message,
			});
			setShowModal(false);
			setPendingFormData(null);
			if (result.success) formRef.current?.reset();
		});
	};

	const handleCancel = () => {
		if (isPending) return;
		setShowModal(false);
		setPendingFormData(null);
	};

	return (
		<>
			{/* Confirmation Modal */}
			{showModal && pendingFormData && (
				<ConfirmModal
					employeeId={pendingFormData.get("id_empleado") as string}
					onConfirm={handleConfirm}
					onCancel={handleCancel}
					isPending={isPending}
				/>
			)}

			<motion.div
				initial={{ opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.35, ease: "easeOut" }}
				className="space-y-5"
			>
				{/* Header */}
				<div>
					<h3 className="text-base font-semibold text-slate-900 dark:text-white">
						Baja de Empleado
					</h3>
					<p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
						Introduce el ID del empleado que deseas dar de baja. Se pedirá
						confirmación.
					</p>
				</div>

				{/* Warning notice */}
				<div className="flex items-start gap-3 px-4 py-3 bg-red-50 dark:bg-red-900/10 border border-red-200/60 dark:border-red-700/30 rounded-xl">
					<FiAlertTriangle className="w-4 h-4 mt-0.5 text-red-500 flex-shrink-0" />
					<p className="text-xs text-red-700 dark:text-red-400 font-medium">
						Zona crítica — esta operación eliminará el acceso del empleado al
						sistema y notificará al departamento de RRHH.
					</p>
				</div>

				{/* Feedback */}
				<FeedbackBanner feedback={feedback} />

				{/* Form */}
				<form ref={formRef} action={handlePreSubmit} className="space-y-4">
					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="terminate-id_empleado"
							className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
						>
							ID del Empleado
						</label>
						<div className="relative">
							<FiHash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
							<input
								id="terminate-id_empleado"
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
                  focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-500
                  transition-all duration-200
                "
							/>
						</div>
					</div>

					{/* Submit — opens modal */}
					<motion.button
						type="submit"
						disabled={isPending}
						whileTap={{ scale: 0.98 }}
						className="
              w-full flex items-center justify-center gap-2
              px-6 py-2.5 rounded-xl text-sm font-semibold
              bg-red-600 hover:bg-red-700 active:bg-red-800
              text-white shadow-sm shadow-red-500/20
              disabled:opacity-60 disabled:cursor-not-allowed
              transition-all duration-200
            "
					>
						<FiUserMinus className="w-4 h-4" />
						Procesar Baja
					</motion.button>
				</form>
			</motion.div>
		</>
	);
}
