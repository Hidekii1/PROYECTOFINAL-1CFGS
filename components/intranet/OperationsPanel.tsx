"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";
import {
	FiAlertTriangle,
	FiAward,
	FiBookOpen,
	FiClock,
	FiCpu,
	FiDollarSign,
	FiLoader,
	FiRefreshCw,
	FiRepeat,
	FiShield,
	FiTarget,
	FiTool,
	FiUserCheck,
	FiUserMinus,
	FiUserPlus,
	FiUsers,
} from "react-icons/fi";

// ─── Lazy-loaded forms (each is its own chunk) ───────────────────────────────

const formLoader = () => (
	<div className="flex items-center justify-center py-12 text-slate-400">
		<FiLoader className="w-5 h-5 animate-spin" />
	</div>
);

const HireForm = dynamic(
	() => import("@/components/intranet/HireForm"),
	{ loading: formLoader },
);
const TerminateForm = dynamic(
	() => import("@/components/intranet/TerminateForm"),
	{ loading: formLoader },
);
const TransferForm = dynamic(
	() => import("@/components/intranet/TransferForm"),
	{ loading: formLoader },
);
const CerrarProyectoForm = dynamic(
	() => import("@/components/intranet/CerrarProyectoForm"),
	{ loading: formLoader },
);
const BajaTemporalForm = dynamic(
	() => import("@/components/intranet/BajaTemporalForm"),
	{ loading: formLoader },
);
const SustitucionHardwareForm = dynamic(
	() => import("@/components/intranet/SustitucionHardwareForm"),
	{ loading: formLoader },
);
const AumentoSalarioForm = dynamic(
	() => import("@/components/intranet/AumentoSalarioForm"),
	{ loading: formLoader },
);
const InscripcionCursoForm = dynamic(
	() => import("@/components/intranet/InscripcionCursoForm"),
	{ loading: formLoader },
);
const PromocionPuestoForm = dynamic(
	() => import("@/components/intranet/PromocionPuestoForm"),
	{ loading: formLoader },
);
const CancelarProyectoForm = dynamic(
	() => import("@/components/intranet/CancelarProyectoForm"),
	{ loading: formLoader },
);
const ReactivarEmpleadoForm = dynamic(
	() => import("@/components/intranet/ReactivarEmpleadoForm"),
	{ loading: formLoader },
);
const AsignarProyectoForm = dynamic(
	() => import("@/components/intranet/AsignarProyectoForm"),
	{ loading: formLoader },
);
const AbrirIncidenciaForm = dynamic(
	() => import("@/components/intranet/AbrirIncidenciaForm"),
	{ loading: formLoader },
);
const ReabrirIncidenciaForm = dynamic(
	() => import("@/components/intranet/ReabrirIncidenciaForm"),
	{ loading: formLoader },
);

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId =
	| "hire" | "terminate" | "transfer" | "close-project" | "leave" | "hardware"
	| "salary" | "course" | "promotion" | "cancel-project" | "reactivate"
	| "assign-project" | "open-incident" | "reopen-incident";

interface Tab {
	id: TabId;
	label: string;
	icon: React.ComponentType<{ className?: string }>;
	color: string;
}

// ─── Tab Config ───────────────────────────────────────────────────────────────

const TABS: Tab[] = [
	{ id: "hire", label: "Contratar", icon: FiUserPlus, color: "text-blue-600 dark:text-blue-400" },
	{ id: "terminate", label: "Despedir", icon: FiUserMinus, color: "text-red-600 dark:text-red-400" },
	{ id: "transfer", label: "Transferir", icon: FiRefreshCw, color: "text-amber-600 dark:text-amber-400" },
	{ id: "close-project", label: "Cerrar Proy.", icon: FiTarget, color: "text-indigo-600 dark:text-indigo-400" },
	{ id: "leave", label: "Baja Temp.", icon: FiClock, color: "text-orange-600 dark:text-orange-400" },
	{ id: "hardware", label: "Sust. HW", icon: FiCpu, color: "text-violet-600 dark:text-violet-400" },
	{ id: "salary", label: "Salario", icon: FiDollarSign, color: "text-emerald-600 dark:text-emerald-400" },
	{ id: "course", label: "Curso", icon: FiBookOpen, color: "text-cyan-600 dark:text-cyan-400" },
	{ id: "promotion", label: "Promoción", icon: FiAward, color: "text-purple-600 dark:text-purple-400" },
	{ id: "cancel-project", label: "Cancelar Proy.", icon: FiAlertTriangle, color: "text-rose-600 dark:text-rose-400" },
	{ id: "reactivate", label: "Reactivar", icon: FiUserCheck, color: "text-teal-600 dark:text-teal-400" },
	{ id: "assign-project", label: "Asignar Proy.", icon: FiUsers, color: "text-sky-600 dark:text-sky-400" },
	{ id: "open-incident", label: "Abrir Incid.", icon: FiTool, color: "text-amber-600 dark:text-amber-400" },
	{ id: "reopen-incident", label: "Reabrir Incid.", icon: FiRepeat, color: "text-red-500 dark:text-red-400" },
];

const TAB_COMPONENTS: Record<TabId, React.ComponentType> = {
	"hire": HireForm,
	"terminate": TerminateForm,
	"transfer": TransferForm,
	"close-project": CerrarProyectoForm,
	"leave": BajaTemporalForm,
	"hardware": SustitucionHardwareForm,
	"salary": AumentoSalarioForm,
	"course": InscripcionCursoForm,
	"promotion": PromocionPuestoForm,
	"cancel-project": CancelarProyectoForm,
	"reactivate": ReactivarEmpleadoForm,
	"assign-project": AsignarProyectoForm,
	"open-incident": AbrirIncidenciaForm,
	"reopen-incident": ReabrirIncidenciaForm,
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function OperationsPanel() {
	const [activeTab, setActiveTab] = useState<TabId>("hire");

	const ActiveForm = TAB_COMPONENTS[activeTab];

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, ease: "easeOut" }}
			className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden font-sans"
		>
			{/* Header */}
			<div className="flex items-center gap-3 px-6 pt-6 pb-5 border-b border-slate-100 dark:border-slate-800">
				<div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center shrink-0">
					<FiShield className="w-4.5 h-4.5 text-white dark:text-slate-900" />
				</div>
				<div>
					<h2 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
						Panel de Operaciones Críticas
					</h2>
					<p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
						14 transacciones DML con ROLLBACK automático
					</p>
				</div>
			</div>

			{/* Tab Bar */}
			<div className="flex overflow-x-auto border-b border-slate-100 dark:border-slate-800 scrollbar-hide">
				{TABS.map((tab) => {
					const isActive = activeTab === tab.id;
					const Icon = tab.icon;
					return (
						<button
							type="button"
							key={tab.id}
							onClick={() => setActiveTab(tab.id)}
							className={`relative shrink-0 flex flex-col items-center gap-1 px-3 py-3 text-[10px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
								isActive
									? "bg-slate-50 dark:bg-slate-800/40 border-b-2 border-blue-600 dark:border-blue-400 text-slate-900 dark:text-white"
									: "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40"
							}`}
						>
							<Icon className={`w-4 h-4 ${isActive ? tab.color : ""}`} />
							<span className="whitespace-nowrap">{tab.label}</span>
						</button>
					);
				})}
			</div>

			{/* Content — lazy loaded */}
			<div className="p-6">
				<ActiveForm />
			</div>
		</motion.div>
	);
}
