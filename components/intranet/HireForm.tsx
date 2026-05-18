"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import {
	FiAlertCircle,
	FiAtSign,
	FiBriefcase,
	FiCheckCircle,
	FiCreditCard,
	FiLoader,
	FiMail,
	FiUser,
} from "react-icons/fi";
import { contratarEmpleado } from "@/app/actions/intranet";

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

const PUESTOS = [
	{ id: 1, label: "Director/a General" },
	{ id: 2, label: "Desarrollador/a Senior" },
	{ id: 3, label: "Desarrollador/a Junior" },
	{ id: 4, label: "Arquitecto/a de Software" },
	{ id: 5, label: "Administrador/a de Sistemas" },
	{ id: 6, label: "Ingeniero/a DevOps" },
	{ id: 7, label: "Diseñador/a UX/UI" },
	{ id: 8, label: "Product Manager" },
	{ id: 9, label: "Comercial" },
	{ id: 10, label: "Técnico/a de Soporte" },
	{ id: 11, label: "Responsable de RRHH" },
	{ id: 12, label: "Analista Financiero/a" },
	{ id: 13, label: "Responsable de Marketing" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function InputField({
	label,
	name,
	type = "text",
	placeholder,
	icon: Icon,
	required = true,
}: {
	label: string;
	name: string;
	type?: string;
	placeholder?: string;
	icon: React.ElementType;
	required?: boolean;
}) {
	return (
		<div className="flex flex-col gap-1.5">
			<label
				htmlFor={`hire-${name}`}
				className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
			>
				{label}
			</label>
			<div className="relative">
				<Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
				<input
					id={`hire-${name}`}
					name={name}
					type={type}
					placeholder={placeholder}
					required={required}
					className="
            w-full pl-10 pr-4 py-2.5 text-sm
            bg-slate-50 dark:bg-slate-800/60
            border border-slate-200 dark:border-slate-700
            rounded-xl text-slate-900 dark:text-white
            placeholder:text-slate-400
            focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500
            transition-all duration-200
          "
				/>
			</div>
		</div>
	);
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
					<FiCheckCircle className="w-4.5 h-4.5 mt-0.5 flex-shrink-0" />
				) : (
					<FiAlertCircle className="w-4.5 h-4.5 mt-0.5 flex-shrink-0" />
				)}
				<span>{feedback.message}</span>
			</motion.div>
		</AnimatePresence>
	);
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HireForm() {
	const formRef = useRef<HTMLFormElement>(null);
	const [feedback, setFeedback] = useState<Feedback>(null);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = (formData: FormData) => {
		setFeedback(null);
		startTransition(async () => {
			const result = await contratarEmpleado(formData);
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
					Nueva Contratación
				</h3>
				<p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
					Completa todos los datos para registrar al nuevo empleado en el
					sistema.
				</p>
			</div>

			{/* Feedback */}
			<FeedbackBanner feedback={feedback} />

			{/* Form */}
			<form ref={formRef} action={handleSubmit} className="space-y-4">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<InputField
						label="Nombre"
						name="nombre"
						placeholder="Ej. Carlos"
						icon={FiUser}
					/>
					<InputField
						label="Apellidos"
						name="apellidos"
						placeholder="Ej. García López"
						icon={FiUser}
					/>
					<InputField
						label="DNI / NIF"
						name="dni"
						placeholder="Ej. 12345678A"
						icon={FiCreditCard}
					/>
					<InputField
						label="Email corporativo"
						name="email_corporativo"
						type="email"
						placeholder="c.garcia@empresa.com"
						icon={FiMail}
					/>
					<InputField
						label="Nombre de usuario"
						name="username"
						placeholder="Ej. cgarcia"
						icon={FiAtSign}
					/>
				</div>

				{/* Departamento select */}
				<div className="flex flex-col gap-1.5">
					<label
						htmlFor="hire-id_departamento"
						className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
					>
						Departamento
					</label>
					<div className="relative">
						<FiBriefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
						<select
							id="hire-id_departamento"
							name="id_departamento"
							required
							defaultValue=""
							className="
                w-full pl-10 pr-4 py-2.5 text-sm appearance-none
                bg-slate-50 dark:bg-slate-800/60
                border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500
                transition-all duration-200
              "
						>
							<option value="" disabled>
								Selecciona un departamento…
							</option>
							{DEPARTMENTS.map((dept) => (
								<option key={dept.id} value={dept.id}>
									{dept.id} — {dept.label}
								</option>
							))}
						</select>
					</div>
				</div>

				{/* Puesto select */}
				<div className="flex flex-col gap-1.5">
					<label
						htmlFor="hire-id_puesto"
						className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
					>
						Puesto
					</label>
					<div className="relative">
						<FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
						<select
							id="hire-id_puesto"
							name="id_puesto"
							required
							defaultValue=""
							className="
                w-full pl-10 pr-4 py-2.5 text-sm appearance-none
                bg-slate-50 dark:bg-slate-800/60
                border border-slate-200 dark:border-slate-700
                rounded-xl text-slate-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500
                transition-all duration-200
              "
						>
							<option value="" disabled>
								Selecciona un puesto…
							</option>
							{PUESTOS.map((puesto) => (
								<option key={puesto.id} value={puesto.id}>
									{puesto.id} — {puesto.label}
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
            bg-blue-600 hover:bg-blue-700 active:bg-blue-800
            text-white shadow-sm shadow-blue-500/20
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
						"Completar Contratación"
					)}
				</motion.button>
			</form>
		</motion.div>
	);
}
