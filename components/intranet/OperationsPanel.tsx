"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
	FiClock,
	FiCpu,
	FiRefreshCw,
	FiShield,
	FiTarget,
	FiUserMinus,
	FiUserPlus,
} from "react-icons/fi";

import BajaTemporalForm from "./BajaTemporalForm";
import CerrarProyectoForm from "./CerrarProyectoForm";
import HireForm from "./HireForm";
import SustitucionHardwareForm from "./SustitucionHardwareForm";
import TerminateForm from "./TerminateForm";
import TransferForm from "./TransferForm";

// ─── Types ────────────────────────────────────────────────────────────────────

type TabId = "hire" | "terminate" | "transfer" | "close-project" | "leave" | "hardware";

interface Tab {
	id: TabId;
	label: string;
	shortLabel: string;
	description: string;
	icon: React.ElementType;
	accentColor: string;
	accentBg: string;
	activeBorder: string;
	activeText: string;
	activeBg: string;
}

// ─── Tab Config ───────────────────────────────────────────────────────────────

const TABS: Tab[] = [
	{
		id: "hire",
		label: "Contratación",
		shortLabel: "Contratar",
		description: "Registrar nuevo empleado",
		icon: FiUserPlus,
		accentColor: "text-blue-600 dark:text-blue-400",
		accentBg: "bg-blue-100 dark:bg-blue-900/30",
		activeBorder: "border-b-2 border-blue-600 dark:border-blue-400",
		activeText: "text-blue-700 dark:text-blue-300",
		activeBg: "bg-blue-50/70 dark:bg-blue-900/10",
	},
	{
		id: "terminate",
		label: "Despido",
		shortLabel: "Despedir",
		description: "Dar de baja permanente",
		icon: FiUserMinus,
		accentColor: "text-red-600 dark:text-red-400",
		accentBg: "bg-red-100 dark:bg-red-900/30",
		activeBorder: "border-b-2 border-red-600 dark:border-red-400",
		activeText: "text-red-700 dark:text-red-300",
		activeBg: "bg-red-50/70 dark:bg-red-900/10",
	},
	{
		id: "transfer",
		label: "Transferencia",
		shortLabel: "Transferir",
		description: "Reasignar departamento",
		icon: FiRefreshCw,
		accentColor: "text-amber-600 dark:text-amber-400",
		accentBg: "bg-amber-100 dark:bg-amber-900/30",
		activeBorder: "border-b-2 border-amber-500 dark:border-amber-400",
		activeText: "text-amber-700 dark:text-amber-300",
		activeBg: "bg-amber-50/70 dark:bg-amber-900/10",
	},
	{
		id: "close-project",
		label: "Cerrar Proyecto",
		shortLabel: "Proyecto",
		description: "Finalizar proyecto activo",
		icon: FiTarget,
		accentColor: "text-indigo-600 dark:text-indigo-400",
		accentBg: "bg-indigo-100 dark:bg-indigo-900/30",
		activeBorder: "border-b-2 border-indigo-600 dark:border-indigo-400",
		activeText: "text-indigo-700 dark:text-indigo-300",
		activeBg: "bg-indigo-50/70 dark:bg-indigo-900/10",
	},
	{
		id: "leave",
		label: "Baja Temporal",
		shortLabel: "Baja",
		description: "Suspender acceso temporal",
		icon: FiClock,
		accentColor: "text-orange-600 dark:text-orange-400",
		accentBg: "bg-orange-100 dark:bg-orange-900/30",
		activeBorder: "border-b-2 border-orange-500 dark:border-orange-400",
		activeText: "text-orange-700 dark:text-orange-300",
		activeBg: "bg-orange-50/70 dark:bg-orange-900/10",
	},
	{
		id: "hardware",
		label: "Sust. Hardware",
		shortLabel: "Hardware",
		description: "Sustituir equipo averiado",
		icon: FiCpu,
		accentColor: "text-violet-600 dark:text-violet-400",
		accentBg: "bg-violet-100 dark:bg-violet-900/30",
		activeBorder: "border-b-2 border-violet-600 dark:border-violet-400",
		activeText: "text-violet-700 dark:text-violet-300",
		activeBg: "bg-violet-50/70 dark:bg-violet-900/10",
	},
];

// ─── Panel header ─────────────────────────────────────────────────────────────

function PanelHeader() {
	return (
		<div className="flex items-center gap-3 px-6 pt-6 pb-5 border-b border-slate-100 dark:border-slate-800">
			<div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center shrink-0">
				<FiShield className="w-4.5 h-4.5 text-white dark:text-slate-900" />
			</div>
			<div>
				<h2 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
					Panel de Operaciones Críticas
				</h2>
				<p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
					Transacciones DML complejas · Acceso restringido
				</p>
			</div>
		</div>
	);
}

// ─── Tab Bar ──────────────────────────────────────────────────────────────────

function TabBar({
	activeTab,
	onTabChange,
}: {
	activeTab: TabId;
	onTabChange: (id: TabId) => void;
}) {
	return (
		<div className="flex overflow-x-auto border-b border-slate-100 dark:border-slate-800 scrollbar-hide">
			{TABS.map((tab) => {
				const isActive = activeTab === tab.id;
				const Icon = tab.icon;
				return (
					<button
						type="button"
						key={tab.id}
						onClick={() => onTabChange(tab.id)}
						className={`
              relative shrink-0 flex flex-col items-center gap-1.5 px-3 py-3.5 text-xs font-medium
              transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500
              ${
								isActive
									? `${tab.activeText} ${tab.activeBg} ${tab.activeBorder}`
									: "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40"
							}
            `}
					>
						<div
							className={`
                w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200
                ${isActive ? tab.accentBg : "bg-slate-100 dark:bg-slate-800"}
              `}
						>
							<Icon
								className={`w-3.5 h-3.5 ${isActive ? tab.accentColor : "text-slate-400 dark:text-slate-500"}`}
							/>
						</div>
						<span className="hidden sm:block whitespace-nowrap">{tab.label}</span>
						<span className="block sm:hidden">{tab.shortLabel}</span>
					</button>
				);
			})}
		</div>
	);
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function OperationsPanel() {
	const [activeTab, setActiveTab] = useState<TabId>("hire");

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, ease: "easeOut" }}
			className="
        w-full
        bg-white dark:bg-slate-900
        border border-slate-200 dark:border-slate-800
        rounded-2xl shadow-sm overflow-hidden
        font-sans
      "
		>
			<PanelHeader />
			<TabBar activeTab={activeTab} onTabChange={setActiveTab} />

			<div className="p-6">
				<AnimatePresence mode="wait">
					{activeTab === "hire" && (
						<motion.div
							key="hire"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -12 }}
							transition={{ duration: 0.22, ease: "easeInOut" }}
						>
							<HireForm />
						</motion.div>
					)}

					{activeTab === "terminate" && (
						<motion.div
							key="terminate"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -12 }}
							transition={{ duration: 0.22, ease: "easeInOut" }}
						>
							<TerminateForm />
						</motion.div>
					)}

					{activeTab === "transfer" && (
						<motion.div
							key="transfer"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -12 }}
							transition={{ duration: 0.22, ease: "easeInOut" }}
						>
							<TransferForm />
						</motion.div>
					)}

					{activeTab === "close-project" && (
						<motion.div
							key="close-project"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -12 }}
							transition={{ duration: 0.22, ease: "easeInOut" }}
						>
							<CerrarProyectoForm />
						</motion.div>
					)}

					{activeTab === "leave" && (
						<motion.div
							key="leave"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -12 }}
							transition={{ duration: 0.22, ease: "easeInOut" }}
						>
							<BajaTemporalForm />
						</motion.div>
					)}

					{activeTab === "hardware" && (
						<motion.div
							key="hardware"
							initial={{ opacity: 0, x: 12 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -12 }}
							transition={{ duration: 0.22, ease: "easeInOut" }}
						>
							<SustitucionHardwareForm />
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</motion.div>
	);
}
