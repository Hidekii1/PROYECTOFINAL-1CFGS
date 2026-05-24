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
  FiTarget,
  FiTool,
  FiUserCheck,
  FiUserMinus,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";

const formLoader = () => (
  <div className="flex items-center justify-center py-12 text-ink/40">
    <FiLoader className="w-5 h-5 animate-spin" />
  </div>
);

const HireForm = dynamic(() => import("@/components/intranet/HireForm"), {
  loading: formLoader,
});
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

type TabId =
  | "hire"
  | "terminate"
  | "transfer"
  | "close-project"
  | "leave"
  | "hardware"
  | "salary"
  | "course"
  | "promotion"
  | "cancel-project"
  | "reactivate"
  | "assign-project"
  | "open-incident"
  | "reopen-incident";

interface Tab {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const TABS: Tab[] = [
  {
    id: "hire",
    label: "Contratar",
    icon: FiUserPlus,
    color: "text-cobalt",
  },
  {
    id: "terminate",
    label: "Despedir",
    icon: FiUserMinus,
    color: "text-red-500",
  },
  {
    id: "transfer",
    label: "Transferir",
    icon: FiRefreshCw,
    color: "text-amber-600",
  },
  {
    id: "close-project",
    label: "Cerrar Proy.",
    icon: FiTarget,
    color: "text-cobalt",
  },
  {
    id: "leave",
    label: "Baja Temp.",
    icon: FiClock,
    color: "text-orange-500",
  },
  {
    id: "hardware",
    label: "Sust. HW",
    icon: FiCpu,
    color: "text-coral",
  },
  {
    id: "salary",
    label: "Salario",
    icon: FiDollarSign,
    color: "text-lime",
  },
  {
    id: "course",
    label: "Curso",
    icon: FiBookOpen,
    color: "text-cobalt",
  },
  {
    id: "promotion",
    label: "Promoción",
    icon: FiAward,
    color: "text-coral",
  },
  {
    id: "cancel-project",
    label: "Cancelar Proy.",
    icon: FiAlertTriangle,
    color: "text-red-500",
  },
  {
    id: "reactivate",
    label: "Reactivar",
    icon: FiUserCheck,
    color: "text-lime",
  },
  {
    id: "assign-project",
    label: "Asignar Proy.",
    icon: FiUsers,
    color: "text-cobalt",
  },
  {
    id: "open-incident",
    label: "Abrir Incid.",
    icon: FiTool,
    color: "text-amber-600",
  },
  {
    id: "reopen-incident",
    label: "Reabrir Incid.",
    icon: FiRepeat,
    color: "text-red-500",
  },
];

const TAB_COMPONENTS: Record<TabId, React.ComponentType> = {
  hire: HireForm,
  terminate: TerminateForm,
  transfer: TransferForm,
  "close-project": CerrarProyectoForm,
  leave: BajaTemporalForm,
  hardware: SustitucionHardwareForm,
  salary: AumentoSalarioForm,
  course: InscripcionCursoForm,
  promotion: PromocionPuestoForm,
  "cancel-project": CancelarProyectoForm,
  reactivate: ReactivarEmpleadoForm,
  "assign-project": AsignarProyectoForm,
  "open-incident": AbrirIncidenciaForm,
  "reopen-incident": ReabrirIncidenciaForm,
};

export default function OperationsPanel() {
  const [activeTab, setActiveTab] = useState<TabId>("hire");

  const ActiveForm = TAB_COMPONENTS[activeTab];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-ink/10 pb-6">
        <h2 className="text-3xl font-bold text-ink font-display">
          Panel de Operaciones
        </h2>
        <p className="text-ink/60 mt-2 label-mono text-sm">
          14 transacciones DML con ROLLBACK automático. CLOUD-OPS-SYS.
        </p>
      </div>

      <div className="flex overflow-x-auto gap-2 border-b border-ink/10 pb-4 scrollbar-hide">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 flex items-center gap-2 px-3 py-2 text-xs label-mono border transition-all ${
                isActive
                  ? "bg-ink text-paper border-ink"
                  : "border-ink/20 text-ink/70 hover:bg-ink/5 hover:text-ink"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "" : tab.color}`} />
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-paper border border-ink/20 p-6 relative">
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />
        <ActiveForm />
      </div>
    </motion.div>
  );
}
