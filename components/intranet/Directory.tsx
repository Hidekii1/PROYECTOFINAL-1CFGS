"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import {
  FiBriefcase,
  FiCpu,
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

function PanelCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-paper border border-ink/20 p-6 relative">
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />
      {children}
    </div>
  );
}

function DataTable({ data }: { data: Record<string, unknown>[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="py-12 text-center text-ink/50 label-mono text-sm">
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
          <tr className="border-b border-ink/20">
            {columns.map((col) => (
              <th
                key={col}
                className="pb-3 px-3 text-xs label-mono uppercase text-ink/50 whitespace-nowrap"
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
                className="border-b border-ink/10 hover:bg-ink/5 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col}
                    className="py-3 px-3 text-ink/80 whitespace-nowrap"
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
      <div className="py-12 text-center text-ink/50 label-mono text-sm">
        No se encontraron empleados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-ink/20 text-xs label-mono uppercase text-ink/50">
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
                className="border-b border-ink/10 hover:bg-ink/5 transition-colors"
              >
                <td className="py-4 pl-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-ink/5 border border-ink/10 flex items-center justify-center text-ink font-bold text-sm font-display">
                      {emp.nombre?.charAt(0) ?? "?"}
                    </div>
                    <div>
                      <p className="font-medium text-ink">
                        {emp.nombre} {emp.apellidos}
                      </p>
                      {emp.email_corporativo && (
                        <p className="text-xs text-ink/50 flex items-center gap-1 mt-0.5 label-mono">
                          <FiMail className="w-3 h-3" /> {emp.email_corporativo}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-4 text-ink/70">
                  <span className="flex items-center gap-1.5">
                    <FiBriefcase className="w-4 h-4 text-ink/40" />
                    {emp.departamento ?? `Depto #${emp.id_departamento ?? "—"}`}
                  </span>
                </td>
                <td className="py-4 text-ink/70">
                  {emp.puesto ?? `Puesto #${emp.id_puesto ?? "—"}`}
                </td>
                <td className="py-4 text-ink/50 text-sm label-mono">
                  {emp.fecha_contratacion
                    ? new Date(emp.fecha_contratacion).toLocaleDateString(
                        "es-ES",
                      )
                    : "—"}
                </td>
                <td className="py-4">
                  <span
                    className={`px-2.5 py-1 text-xs label-mono border ${
                      !emp.estado || emp.estado === "ACTIVO"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : emp.estado === "BAJA_TEMPORAL"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-red-50 text-red-600 border-red-200"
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
      className="space-y-6"
    >
      <div className="border-b border-ink/10 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-ink font-display">
              Directorio y Consultas
            </h2>
            <p className="text-ink/60 mt-2 label-mono text-sm">
              Consultas SQL de lectura en tiempo real. CLOUD-QUERY-SYS.
            </p>
          </div>

          {activeQuery === "empleados" && (
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
              <input
                type="text"
                placeholder="Buscar empleado..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-ink/20 bg-paper text-sm label-mono focus:border-cobalt w-full sm:w-64 outline-none transition-colors text-ink placeholder:text-ink/40"
              />
            </div>
          )}
        </div>
      </div>

      <div>
        <p className="text-[10px] uppercase label-mono text-ink/50 mb-3">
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
                className={`flex flex-col items-center gap-1.5 px-3 py-3 text-xs label-mono border transition-all ${
                  isActive
                    ? "bg-ink text-paper border-ink"
                    : "border-ink/20 text-ink/70 hover:bg-ink/5 hover:text-ink hover:border-ink/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-center leading-tight">{query.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 px-1 py-2 border-b border-ink/10">
        <CurrentIcon className="w-4 h-4 text-cobalt" />
        <span className="text-xs label-mono text-ink/60">
          <strong className="text-ink">{currentQuery.label}</strong>
          {" — "}
          {currentQuery.description}
        </span>
      </div>

      <PanelCard>
        {isLoading ? (
          <div className="py-12 flex flex-col items-center gap-3 text-ink/50">
            <FiLoader className="w-6 h-6 animate-spin" />
            <span className="text-sm label-mono">Ejecutando consulta…</span>
          </div>
        ) : activeQuery === "empleados" ? (
          <EmployeeGrid empleados={empleados} search={search} />
        ) : (
          <DataTable data={queryData} />
        )}
      </PanelCard>
    </motion.div>
  );
}
