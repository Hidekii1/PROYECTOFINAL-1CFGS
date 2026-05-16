"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
	FiActivity,
	FiBriefcase,
	FiDollarSign,
	FiFolder,
	FiGrid,
	FiMenu,
	FiSettings,
	FiUsers,
	FiX,
} from "react-icons/fi";
import type { DashboardMetrics } from "@/types/intranet";
import Directory from "./Directory";
import OperationsPanel from "./OperationsPanel";

interface DashboardClientProps {
	metrics: DashboardMetrics | null;
}

export default function DashboardClient({ metrics }: DashboardClientProps) {
	const [activeTab, setActiveTab] = useState<
		"dashboard" | "directory" | "operations"
	>("dashboard");
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const renderDashboard = () => {
		if (!metrics) {
			return (
				<div className="p-6 bg-red-50 text-red-600 border border-red-200">
					<p className="font-medium">Error al cargar las métricas.</p>
					<p className="text-sm mt-1">
						Verifica la conexión con la API externa.
					</p>
				</div>
			);
		}

		const cards = [
			{
				title: "Total Empleados",
				value: metrics.totalEmployees,
				icon: <FiUsers className="w-6 h-6 text-cobalt" />,
			},
			{
				title: "Empleados Activos",
				value: metrics.activeEmployees,
				icon: <FiActivity className="w-6 h-6 text-lime" />,
			},
			{
				title: "Departamentos",
				value: metrics.totalDepartments,
				icon: <FiBriefcase className="w-6 h-6 text-ink" />,
			},
			{
				title: "Salario Promedio",
				value: `$${metrics.averageSalary.toLocaleString()}`,
				icon: <FiDollarSign className="w-6 h-6 text-cobalt" />,
			},
		];

		return (
			<motion.div
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
				className="space-y-8"
			>
				<div className="border-b border-ink/10 pb-6">
					<h2 className="text-3xl font-bold text-ink font-display">
						Panel General
					</h2>
					<p className="text-ink/60 mt-2 label-mono text-sm">
						Métricas en tiempo real. CLOUD-METRICS-SYS.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{cards.map((card, idx) => (
						<div
							key={idx}
							className="bg-paper border border-ink/20 p-6 relative group hover:border-cobalt transition-colors"
						>
							<div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
							<div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />

							<div className="flex items-center justify-between">
								<div>
									<p className="text-xs label-mono text-ink/70 uppercase">
										{card.title}
									</p>
									<p className="text-3xl font-bold text-ink mt-2 font-display">
										{card.value}
									</p>
								</div>
								<div className="p-3 bg-ink/5 border border-ink/10">
									{card.icon}
								</div>
							</div>
						</div>
					))}
				</div>
			</motion.div>
		);
	};

	const menuItems = [
		{
			id: "dashboard",
			label: "Dashboard",
			icon: <FiGrid className="w-5 h-5" />,
		},
		{
			id: "directory",
			label: "Directorio",
			icon: <FiFolder className="w-5 h-5" />,
		},
		{
			id: "operations",
			label: "Operaciones",
			icon: <FiSettings className="w-5 h-5" />,
		},
	] as const;

	return (
		<div className="min-h-screen bg-paper flex flex-col md:flex-row font-sans">
			{/* Mobile Sidebar Toggle */}
			<div className="md:hidden p-4 border-b border-ink/20 flex justify-between items-center bg-paper relative z-20">
				<div className="flex items-center gap-2">
					<div className="flex h-6 w-6 items-center justify-center bg-ink text-lime">
						<svg
							viewBox="0 0 24 24"
							width="12"
							height="12"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.4"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M17 19h-9a4 4 0 1 1 .6-7.96A6 6 0 0 1 20 13a4 4 0 0 1-3 6Z" />
						</svg>
					</div>
					<span className="font-display font-bold text-ink">Intranet</span>
				</div>
				<button
					onClick={() => setIsSidebarOpen(!isSidebarOpen)}
					className="p-2 text-ink"
				>
					{isSidebarOpen ? (
						<FiX className="w-6 h-6" />
					) : (
						<FiMenu className="w-6 h-6" />
					)}
				</button>
			</div>

			{/* Sidebar */}
			<AnimatePresence>
				{(isSidebarOpen ||
					(typeof window !== "undefined" && window.innerWidth >= 768)) && (
					<motion.aside
						initial={{ x: -300 }}
						animate={{ x: 0 }}
						exit={{ x: -300 }}
						className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-paper border-r border-ink/20 flex flex-col z-10 transition-transform duration-300 ${
							isSidebarOpen
								? "translate-x-0"
								: "-translate-x-full md:translate-x-0"
						}`}
					>
						<div className="p-6 border-b border-ink/20 hidden md:flex items-center gap-3">
							<div className="flex h-8 w-8 items-center justify-center bg-ink text-lime">
								<svg
									viewBox="0 0 24 24"
									width="16"
									height="16"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.4"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M17 19h-9a4 4 0 1 1 .6-7.96A6 6 0 0 1 20 13a4 4 0 0 1-3 6Z" />
								</svg>
							</div>
							<div className="flex flex-col leading-none">
								<span className="font-display text-lg font-bold text-ink">
									Cloudium
								</span>
								<span className="label-mono text-[10px] text-ink/60">
									INTRANET
								</span>
							</div>
						</div>

						<nav className="flex-1 p-4 space-y-2 overflow-y-auto">
							<p className="text-[10px] uppercase label-mono text-ink/50 px-3 pb-2">
								Menú Principal
							</p>
							{menuItems.map((item) => (
								<button
									key={item.id}
									onClick={() => {
										setActiveTab(item.id);
										setIsSidebarOpen(false);
									}}
									className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm label-mono transition-colors border ${
										activeTab === item.id
											? "bg-ink/5 border-ink text-ink font-bold"
											: "border-transparent text-ink/70 hover:bg-ink/5 hover:text-ink"
									}`}
								>
									{item.icon}
									{item.label}
								</button>
							))}
						</nav>

						<div className="p-4 border-t border-ink/20">
							<button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-red-500 text-red-600 hover:bg-red-50 transition-colors label-mono text-xs">
								[ Cerrar Sesión ]
							</button>
						</div>
					</motion.aside>
				)}
			</AnimatePresence>

			{/* Main Content Overlay for Mobile */}
			{isSidebarOpen && (
				<div
					className="fixed inset-0 bg-ink/20 z-0 md:hidden backdrop-blur-sm"
					onClick={() => setIsSidebarOpen(false)}
				/>
			)}

			{/* Main Content Area */}
			<main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto w-full max-w-6xl mx-auto">
				{activeTab === "dashboard" && renderDashboard()}
				{activeTab === "directory" && (
					<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
						<Directory />
					</motion.div>
				)}
				{activeTab === "operations" && (
					<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
						<OperationsPanel />
					</motion.div>
				)}
			</main>
		</div>
	);
}
