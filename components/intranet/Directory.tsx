"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
	FiBriefcase,
	FiFilter,
	FiMail,
	FiSearch,
	FiUser,
} from "react-icons/fi";
import { getEmployees } from "@/app/actions/intranet";
import type { Employee } from "@/types/intranet";

export default function Directory() {
	const [employees, setEmployees] = useState<Employee[]>([]);
	const [search, setSearch] = useState("");
	const [filterDept, setFilterDept] = useState("Todos");
	const [filterStatus, setFilterStatus] = useState("Todos");
	const [isLoading, setIsLoading] = useState(true);

	const fetchEmployees = async () => {
		setIsLoading(true);
		const data = await getEmployees();
		setEmployees(data);
		setIsLoading(false);
	};

	useEffect(() => {
		fetchEmployees();
	}, []);

	const filteredEmployees = employees.filter((emp) => {
		const matchesSearch =
			emp.name.toLowerCase().includes(search.toLowerCase()) ||
			emp.department.toLowerCase().includes(search.toLowerCase());
		const matchesDept = filterDept === "Todos" || emp.department === filterDept;
		const matchesStatus =
			filterStatus === "Todos" || emp.status === filterStatus;

		return matchesSearch && matchesDept && matchesStatus;
	});

	const departments = [
		"Todos",
		...Array.from(new Set(employees.map((e) => e.department))),
	];

	return (
		<div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 font-sans">
			<div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
				<div>
					<h2 className="text-xl font-bold text-zinc-900 dark:text-white">
						Directorio de Empleados
					</h2>
					<p className="text-sm text-zinc-500 dark:text-zinc-400">
						Gestiona y visualiza la nómina de la empresa.
					</p>
				</div>

				<div className="flex flex-col sm:flex-row gap-3">
					<div className="relative">
						<FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
						<input
							type="text"
							placeholder="Buscar por nombre o depto..."
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							className="pl-10 pr-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-sm focus:ring-2 focus:ring-blue-500 w-full sm:w-64 outline-none transition-all dark:text-white"
						/>
					</div>

					<select
						value={filterDept}
						onChange={(e) => setFilterDept(e.target.value)}
						className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer dark:text-white"
					>
						{departments.map((dept) => (
							<option key={dept} value={dept}>
								{dept}
							</option>
						))}
					</select>

					<select
						value={filterStatus}
						onChange={(e) => setFilterStatus(e.target.value)}
						className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer dark:text-white"
					>
						<option value="Todos">Estado: Todos</option>
						<option value="Activo">Activos</option>
						<option value="Baja">Bajas</option>
					</select>
				</div>
			</div>

			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="border-b border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-500 dark:text-zinc-400">
							<th className="pb-3 pl-2">Empleado</th>
							<th className="pb-3">Departamento</th>
							<th className="pb-3">Salario</th>
							<th className="pb-3">Estado</th>
						</tr>
					</thead>
					<tbody className="text-sm">
						{isLoading ? (
							<tr>
								<td colSpan={4} className="py-8 text-center text-zinc-500">
									Cargando directorio...
								</td>
							</tr>
						) : filteredEmployees.length === 0 ? (
							<tr>
								<td colSpan={4} className="py-8 text-center text-zinc-500">
									No se encontraron empleados.
								</td>
							</tr>
						) : (
							<AnimatePresence>
								{filteredEmployees.map((emp) => (
									<motion.tr
										key={emp.id}
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, scale: 0.95 }}
										transition={{ duration: 0.2 }}
										className="border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
									>
										<td className="py-4 pl-2">
											<div className="flex items-center gap-3">
												<div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
													{emp.name.charAt(0)}
												</div>
												<div>
													<p className="font-medium text-zinc-900 dark:text-white">
														{emp.name}
													</p>
													<p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
														<FiMail className="w-3 h-3" /> {emp.email}
													</p>
												</div>
											</div>
										</td>
										<td className="py-4 text-zinc-600 dark:text-zinc-300">
											<span className="flex items-center gap-1.5">
												<FiBriefcase className="w-4 h-4 text-zinc-400" />
												{emp.department}
											</span>
										</td>
										<td className="py-4 font-medium text-zinc-900 dark:text-white">
											${emp.salary.toLocaleString()}
										</td>
										<td className="py-4">
											<span
												className={`px-2.5 py-1 text-xs rounded-full font-medium ${
													emp.status === "Activo"
														? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
														: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
												}`}
											>
												{emp.status}
											</span>
										</td>
									</motion.tr>
								))}
							</AnimatePresence>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}
