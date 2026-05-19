"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import {
  FiBriefcase,
  FiCpu,
  FiDatabase,
  FiDollarSign,
  FiFileText,
  FiLoader,
  FiMail,
  FiSearch,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import {
  obtenerConsultaAvanzada,
  obtenerEmpleados,
} from "@/app/actions/intranet";
import type { Empleado } from "@/types/intranet";

// ─── Tipos de consultas disponibles ──────────────────────────────────────────

type QueryType =
  | "empleados"
  | "empleados-incidencias"
  | "proyectos-activos"
  | "historial-salarial"
  | "equipos"
  | "auditoria";

interface QueryOption {
  id: QueryType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const QUERIES: QueryOption[] = [
  {
    id: "empleados",
    label: "Directorio de Empleados",
    description: "Listado de empleados activos con departamento y puesto",
    icon: FiUsers,
  },
  {
    id: "empleados-incidencias",
    label: "Empleados con Incidencias",
    description: "Empleados que tienen incidencias abiertas",
    icon: FiUser,
  },
  {
    id: "proyectos-activos",
    label: "Proyectos en Curso",
    description: "Proyectos activos con empleados asignados",
    icon: FiBriefcase,
  },
  {
    id: "historial-salarial",
    label: "Historial Salarial",
    description: "Salario vigente de cada empleado activo",
    icon: FiDollarSign,
  },
  {
    id: "equipos",
    label: "Equipos Informáticos",
    description: "Inventario de equipos agrupados por estado",
    icon: FiCpu,
  },
  {
    id: "auditoria",
    label: "Registro de Auditoría",
    description: "Últimas 50 acciones registradas en el sistema",
    icon: FiFileText,
  },
];

// ─── Componente para renderizar tabla genérica ───────────────────────────────

function DataTable({ data }: { data: Record<string, unknown>[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500 dark:text-slate-400">
        No se encontraron resultados para esta consulta.
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  const getRowKey = (row: Record<string, unknown>, idx: number): string => {
    const idField = columns.find((c) => c.startsWith("id_"));
    return idField ? String(row[idField]) : `row-${idx}`;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-700">
            {columns.map((col) => (
              <th
                key={col}
                className="pb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 whitespace-nowrap"
              >
                {col.replace(/_/g, " ")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          <AnimatePresence>
            {data.map((row, idx) => (
              <motion.tr
                key={getRowKey(row, idx)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, delay: idx * 0.02 }}
                className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col}
                    className="py-3 px-3 text-slate-700 dark:text-slate-300 whitespace-nowrap"
                  >
                    {formatCellValue(row[col])}
                  </td>
                ))}
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}

function formatCellValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "number") return value.toLocaleString("es-ES");
  if (typeof value === "string" && value.match(/^\d{4}-\d{2}-\d{2}/)) {
    return new Date(value).toLocaleDateString("es-ES");
  }
  return String(value);
}

// ─── Vista de empleados con tarjetas ─────────────────────────────────────────

function EmployeeGrid({
  empleados,
  search,
}: {
  empleados: Empleado[];
  search: string;
}) {
  const term = search.toLowerCase();
  const filtered = empleados.filter(
    (emp) =>
      (emp.nombre ?? "").toLowerCase().includes(term) ||
      (emp.apellidos ?? "").toLowerCase().includes(term) ||
      (emp.username ?? "").toLowerCase().includes(term) ||
      (emp.email_corporativo ?? "").toLowerCase().includes(term),
  );

  if (filtered.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500 dark:text-slate-400">
        No se encontraron empleados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <th className="pb-3 pl-2">Empleado</th>
            <th className="pb-3">Departamento</th>
            <th className="pb-3">Puesto</th>
            <th className="pb-3">Ingreso</th>
            <th className="pb-3">Estado</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          <AnimatePresence>
            {filtered.map((emp) => (
              <motion.tr
                key={emp.id_empleado}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
              >
                <td className="py-4 pl-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                      {emp.nombre?.charAt(0) ?? "?"}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {emp.nombre} {emp.apellidos}
                      </p>
                      {emp.email_corporativo && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                          <FiMail className="w-3 h-3" /> {emp.email_corporativo}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-4 text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <FiBriefcase className="w-4 h-4 text-slate-400" />
                    {emp.departamento ?? `Depto #${emp.id_departamento ?? "—"}`}
                  </span>
                </td>
                <td className="py-4 text-slate-600 dark:text-slate-300">
                  {emp.puesto ?? `Puesto #${emp.id_puesto ?? "—"}`}
                </td>
                <td className="py-4 text-slate-500 dark:text-slate-400 text-sm">
                  {emp.fecha_contratacion
                    ? new Date(emp.fecha_contratacion).toLocaleDateString(
                        "es-ES",
                      )
                    : "—"}
                </td>
                <td className="py-4">
                  <span
                    className={`px-2.5 py-1 text-xs rounded-full font-medium ${
                      !emp.estado || emp.estado === "ACTIVO"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : emp.estado === "BAJA_TEMPORAL"
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {!emp.estado || emp.estado === "ACTIVO"
                      ? "Activo"
                      : emp.estado === "BAJA_TEMPORAL"
                        ? "Baja Temporal"
                        : "Despedido"}
                  </span>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
}

// ─── Componente Principal ────────────────────────────────────────────────────

export default function Directory() {
  const [activeQuery, setActiveQuery] = useState<QueryType>("empleados");
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [queryData, setQueryData] = useState<Record<string, unknown>[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const ejecutarConsulta = useCallback(async (tipo: QueryType) => {
    setIsLoading(true);
    setQueryData([]);

    if (tipo === "empleados") {
      const data = await obtenerEmpleados();
      setEmpleados(Array.isArray(data) ? data : []);
    } else {
      const data = await obtenerConsultaAvanzada(tipo);
      setQueryData(
        Array.isArray(data) ? (data as Record<string, unknown>[]) : [],
      );
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    ejecutarConsulta(activeQuery);
  }, [activeQuery, ejecutarConsulta]);

  const currentQuery = QUERIES.find((q) => q.id === activeQuery) ?? QUERIES[0];
  const CurrentIcon = currentQuery.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden font-sans"
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center shrink-0">
              <FiDatabase className="w-4.5 h-4.5 text-white dark:text-slate-900" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                Directorio y Consultas
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Consultas SQL de lectura en tiempo real
              </p>
            </div>
          </div>

          {activeQuery === "empleados" && (
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar empleado..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-blue-500 w-full sm:w-64 outline-none transition-all dark:text-white"
              />
            </div>
          )}
        </div>
      </div>

      {/* Query Selector */}
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Seleccionar Consulta
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {QUERIES.map((query) => {
            const Icon = query.icon;
            const isActive = activeQuery === query.id;
            return (
              <button
                type="button"
                key={query.id}
                onClick={() => setActiveQuery(query.id)}
                className={`
									flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl text-xs font-medium
									transition-all duration-200 border
									${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 shadow-sm"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  }
								`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? "text-blue-600 dark:text-blue-400" : ""}`}
                />
                <span className="text-center leading-tight">{query.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Query Info */}
      <div className="px-6 py-3 flex items-center gap-2 bg-slate-50/30 dark:bg-slate-800/10 border-b border-slate-100 dark:border-slate-800">
        <CurrentIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        <span className="text-xs text-slate-600 dark:text-slate-400">
          <strong className="text-slate-900 dark:text-white">
            {currentQuery.label}
          </strong>
          {" — "}
          {currentQuery.description}
        </span>
      </div>

      {/* Data Display */}
      <div className="p-6">
        {isLoading ? (
          <div className="py-12 flex flex-col items-center gap-3 text-slate-500 dark:text-slate-400">
            <FiLoader className="w-6 h-6 animate-spin" />
            <span className="text-sm">Ejecutando consulta…</span>
          </div>
        ) : activeQuery === "empleados" ? (
          <EmployeeGrid empleados={empleados} search={search} />
        ) : (
          <DataTable data={queryData} />
        )}
      </div>
    </motion.div>
  );
}
