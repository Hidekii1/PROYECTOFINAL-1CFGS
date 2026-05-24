"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FiActivity,
  FiCheckCircle,
  FiCpu,
  FiDatabase,
  FiDownload,
  FiLoader,
  FiLock,
  FiRefreshCw,
  FiSave,
  FiShield,
  FiUsers,
  FiXCircle,
} from "react-icons/fi";
import {
  crearRoles,
  crearUsuarios,
  demostrarBloqueo,
  exportarCSV,
  exportarJSON,
  listarBackups,
  obtenerConfigConcurrencia,
  obtenerEstadoBloqueos,
  obtenerInformeConcurrencia,
  realizarBackup,
  restaurarBD,
  verificarPrivilegios,
} from "@/app/actions/intranet";

type AdminTab = "seguridad" | "backup" | "concurrencia";

interface FeedbackState {
  type: "success" | "error" | null;
  message: string;
}

function FeedbackBanner({ feedback }: { feedback: FeedbackState }) {
  if (!feedback.type) return null;
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className={`p-3 text-sm font-medium border mb-4 ${
        feedback.type === "success"
          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
          : "bg-red-50 text-red-600 border-red-200"
      }`}
    >
      <span className="flex items-center gap-2">
        {feedback.type === "success" ? (
          <FiCheckCircle className="w-4 h-4" />
        ) : (
          <FiXCircle className="w-4 h-4" />
        )}
        {feedback.message}
      </span>
    </motion.div>
  );
}

function DataViewer({ data }: { data: unknown }) {
  if (!data) return null;
  return (
    <div className="mt-4 bg-ink/5 border border-ink/10 p-4 overflow-x-auto max-h-80 overflow-y-auto">
      <pre className="text-xs font-mono text-ink/80 whitespace-pre-wrap">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

// ─── Sección: Seguridad DCL ──────────────────────────────────────────────────

function SeguridadSection() {
  const [feedback, setFeedback] = useState<FeedbackState>({
    type: null,
    message: "",
  });
  const [loading, setLoading] = useState<string | null>(null);
  const [resultado, setResultado] = useState<unknown>(null);

  const ejecutar = async (accion: string) => {
    setLoading(accion);
    setFeedback({ type: null, message: "" });
    setResultado(null);

    let res;
    switch (accion) {
      case "roles":
        res = await crearRoles();
        break;
      case "usuarios":
        res = await crearUsuarios();
        break;
      case "verificar":
        res = await verificarPrivilegios();
        break;
      default:
        return;
    }

    setFeedback({
      type: res.success ? "success" : "error",
      message: res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-ink/10 pb-4">
        <h3 className="text-2xl font-display text-ink">
          Control de Acceso (DCL)
        </h3>
        <p className="text-ink/60 label-mono text-xs mt-1">
          Gestión de roles, GRANT y REVOKE con principio de mínimo privilegio
        </p>
      </div>

      <FeedbackBanner feedback={feedback} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => ejecutar("roles")}
          disabled={loading !== null}
          className="flex flex-col items-center gap-3 p-6 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
        >
          <FiShield className="w-8 h-8 text-cobalt" />
          <span className="font-medium text-sm text-ink">
            Crear Roles + GRANT
          </span>
          <span className="text-xs text-ink/50 text-center">
            Administrador, RRHH, EmpleadoBase
          </span>
          {loading === "roles" && <FiLoader className="w-4 h-4 animate-spin" />}
        </button>

        <button
          type="button"
          onClick={() => ejecutar("usuarios")}
          disabled={loading !== null}
          className="flex flex-col items-center gap-3 p-6 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
        >
          <FiUsers className="w-8 h-8 text-lime" />
          <span className="font-medium text-sm text-ink">
            Crear Usuarios MySQL
          </span>
          <span className="text-xs text-ink/50 text-center">
            admin_sistema, usuario_rrhh, empleado_base
          </span>
          {loading === "usuarios" && (
            <FiLoader className="w-4 h-4 animate-spin" />
          )}
        </button>

        <button
          type="button"
          onClick={() => ejecutar("verificar")}
          disabled={loading !== null}
          className="flex flex-col items-center gap-3 p-6 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
        >
          <FiLock className="w-8 h-8 text-coral" />
          <span className="font-medium text-sm text-ink">
            Verificar Privilegios
          </span>
          <span className="text-xs text-ink/50 text-center">
            SHOW GRANTS de cada rol
          </span>
          {loading === "verificar" && (
            <FiLoader className="w-4 h-4 animate-spin" />
          )}
        </button>
      </div>

      <DataViewer data={resultado} />
    </div>
  );
}

// ─── Sección: Backup y Exportación ───────────────────────────────────────────

function BackupSection() {
  const [feedback, setFeedback] = useState<FeedbackState>({
    type: null,
    message: "",
  });
  const [loading, setLoading] = useState<string | null>(null);
  const [resultado, setResultado] = useState<unknown>(null);

  const ejecutarBackup = async () => {
    setLoading("backup");
    setFeedback({ type: null, message: "" });
    const res = await realizarBackup();
    setFeedback({
      type: res.success ? "success" : "error",
      message: res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  const ejecutarRestaurar = async () => {
    if (
      !confirm(
        "ATENCIÓN: Esto eliminará todos los datos actuales y restaurará desde el esquema original. ¿Continuar?",
      )
    )
      return;
    setLoading("restaurar");
    setFeedback({ type: null, message: "" });
    const res = await restaurarBD();
    setFeedback({
      type: res.success ? "success" : "error",
      message: res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  const verBackups = async () => {
    setLoading("listar");
    const backups = await listarBackups();
    setResultado(backups);
    setFeedback({
      type: "success",
      message: `${(backups as unknown[]).length} backups encontrados.`,
    });
    setLoading(null);
  };

  const descargarCSV = async (tipo: "empleados" | "salarios" | "equipos") => {
    setLoading(tipo);
    const csv = await exportarCSV(tipo);
    if (csv) {
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${tipo}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback({
        type: "success",
        message: `${tipo}.csv descargado correctamente.`,
      });
    } else {
      setFeedback({ type: "error", message: "Error al generar el CSV." });
    }
    setLoading(null);
  };

  const descargarJSON = async (tipo: "empleados" | "proyectos") => {
    setLoading(tipo);
    const datos = await exportarJSON(tipo);
    if (datos.length > 0) {
      const blob = new Blob([JSON.stringify(datos, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${tipo}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback({
        type: "success",
        message: `${tipo}.json descargado (${datos.length} registros).`,
      });
    } else {
      setFeedback({ type: "error", message: "Error al generar el JSON." });
    }
    setLoading(null);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-ink/10 pb-4">
        <h3 className="text-2xl font-display text-ink">Backup y Exportación</h3>
        <p className="text-ink/60 label-mono text-xs mt-1">
          Copias de seguridad, restauración y exportación a CSV/JSON
        </p>
      </div>

      <FeedbackBanner feedback={feedback} />

      {/* Backup & Restore */}
      <div>
        <p className="text-xs label-mono text-ink/50 mb-3 uppercase">
          Copia de seguridad
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={ejecutarBackup}
            disabled={loading !== null}
            className="flex items-center gap-2 p-4 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
          >
            <FiSave className="w-5 h-5 text-cobalt" />
            <div className="text-left">
              <span className="text-sm font-medium text-ink block">
                Backup Completo
              </span>
              <span className="text-xs text-ink/50">mysqldump</span>
            </div>
            {loading === "backup" && (
              <FiLoader className="w-4 h-4 animate-spin ml-auto" />
            )}
          </button>

          <button
            type="button"
            onClick={ejecutarRestaurar}
            disabled={loading !== null}
            className="flex items-center gap-2 p-4 border border-red-200 hover:border-red-400 hover:bg-red-50 transition-all"
          >
            <FiRefreshCw className="w-5 h-5 text-red-500" />
            <div className="text-left">
              <span className="text-sm font-medium text-ink block">
                Restaurar BD
              </span>
              <span className="text-xs text-red-400">
                Desde esquema original
              </span>
            </div>
            {loading === "restaurar" && (
              <FiLoader className="w-4 h-4 animate-spin ml-auto" />
            )}
          </button>

          <button
            type="button"
            onClick={verBackups}
            disabled={loading !== null}
            className="flex items-center gap-2 p-4 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
          >
            <FiDatabase className="w-5 h-5 text-ink/60" />
            <div className="text-left">
              <span className="text-sm font-medium text-ink block">
                Ver Backups
              </span>
              <span className="text-xs text-ink/50">Listar archivos</span>
            </div>
            {loading === "listar" && (
              <FiLoader className="w-4 h-4 animate-spin ml-auto" />
            )}
          </button>
        </div>
      </div>

      {/* Export CSV */}
      <div>
        <p className="text-xs label-mono text-ink/50 mb-3 uppercase">
          Exportar a CSV
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(["empleados", "salarios", "equipos"] as const).map((tipo) => (
            <button
              key={tipo}
              type="button"
              onClick={() => descargarCSV(tipo)}
              disabled={loading !== null}
              className="flex items-center gap-2 p-3 border border-ink/20 hover:border-lime hover:bg-lime/10 transition-all"
            >
              <FiDownload className="w-4 h-4 text-ink/60" />
              <span className="text-sm text-ink capitalize">{tipo}.csv</span>
              {loading === tipo && (
                <FiLoader className="w-3 h-3 animate-spin ml-auto" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Export JSON */}
      <div>
        <p className="text-xs label-mono text-ink/50 mb-3 uppercase">
          Exportar a JSON
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(["empleados", "proyectos"] as const).map((tipo) => (
            <button
              key={tipo}
              type="button"
              onClick={() => descargarJSON(tipo)}
              disabled={loading !== null}
              className="flex items-center gap-2 p-3 border border-ink/20 hover:border-lime hover:bg-lime/10 transition-all"
            >
              <FiDownload className="w-4 h-4 text-ink/60" />
              <span className="text-sm text-ink capitalize">{tipo}.json</span>
              {loading === tipo && (
                <FiLoader className="w-3 h-3 animate-spin ml-auto" />
              )}
            </button>
          ))}
        </div>
      </div>

      <DataViewer data={resultado} />
    </div>
  );
}

// ─── Sección: Concurrencia ───────────────────────────────────────────────────

function ConcurrenciaSection() {
  const [feedback, setFeedback] = useState<FeedbackState>({
    type: null,
    message: "",
  });
  const [loading, setLoading] = useState<string | null>(null);
  const [resultado, setResultado] = useState<unknown>(null);
  const [idEmpleado, setIdEmpleado] = useState("6");

  const verConfiguracion = async () => {
    setLoading("config");
    setFeedback({ type: null, message: "" });
    const res = await obtenerConfigConcurrencia();
    setFeedback({
      type: res.success ? "success" : "error",
      message: res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  const verBloqueos = async () => {
    setLoading("bloqueos");
    setFeedback({ type: null, message: "" });
    const res = await obtenerEstadoBloqueos();
    setFeedback({
      type: res.success ? "success" : "error",
      message: res.success ? "Estado de bloqueos obtenido." : res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  const ejecutarDemo = async () => {
    setLoading("demo");
    setFeedback({ type: null, message: "" });
    setResultado(null);
    const res = await demostrarBloqueo(Number(idEmpleado));
    setFeedback({
      type: res.success ? "success" : "error",
      message: res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  const verInforme = async () => {
    setLoading("informe");
    setFeedback({ type: null, message: "" });
    const res = await obtenerInformeConcurrencia();
    setFeedback({
      type: res.success ? "success" : "error",
      message: res.success ? "Informe técnico generado." : res.message,
    });
    if (res.data) setResultado(res.data);
    setLoading(null);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-ink/10 pb-4">
        <h3 className="text-2xl font-display text-ink">
          Concurrencia y Aislamiento
        </h3>
        <p className="text-ink/60 label-mono text-xs mt-1">
          Nivel de aislamiento, bloqueos pesimistas (FOR UPDATE) y diagnóstico
          en tiempo real
        </p>
      </div>

      <FeedbackBanner feedback={feedback} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={verConfiguracion}
          disabled={loading !== null}
          className="flex items-center gap-3 p-5 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
        >
          <FiCpu className="w-6 h-6 text-cobalt" />
          <div className="text-left">
            <span className="text-sm font-medium text-ink block">
              Configuración SGBD
            </span>
            <span className="text-xs text-ink/50">
              Aislamiento, timeouts, pool
            </span>
          </div>
          {loading === "config" && (
            <FiLoader className="w-4 h-4 animate-spin ml-auto" />
          )}
        </button>

        <button
          type="button"
          onClick={verBloqueos}
          disabled={loading !== null}
          className="flex items-center gap-3 p-5 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all"
        >
          <FiActivity className="w-6 h-6 text-lime" />
          <div className="text-left">
            <span className="text-sm font-medium text-ink block">
              Estado de Bloqueos
            </span>
            <span className="text-xs text-ink/50">
              Transacciones y locks activos
            </span>
          </div>
          {loading === "bloqueos" && (
            <FiLoader className="w-4 h-4 animate-spin ml-auto" />
          )}
        </button>

        <button
          type="button"
          onClick={verInforme}
          disabled={loading !== null}
          className="flex items-center gap-3 p-5 border border-ink/20 hover:border-cobalt hover:bg-ink/5 transition-all md:col-span-2"
        >
          <FiDatabase className="w-6 h-6 text-coral" />
          <div className="text-left">
            <span className="text-sm font-medium text-ink block">
              Informe Técnico Completo
            </span>
            <span className="text-xs text-ink/50">
              Estrategia, justificación y configuración detallada
            </span>
          </div>
          {loading === "informe" && (
            <FiLoader className="w-4 h-4 animate-spin ml-auto" />
          )}
        </button>
      </div>

      {/* Demo de bloqueo pesimista */}
      <div className="border border-ink/20 p-5 space-y-3">
        <p className="text-sm font-medium text-ink flex items-center gap-2">
          <FiLock className="w-4 h-4" />
          Demostración de Bloqueo Pesimista (FOR UPDATE)
        </p>
        <p className="text-xs text-ink/50">
          Bloquea una fila de empleado durante 3 segundos. Cualquier transacción
          concurrente sobre la misma fila quedará en espera.
        </p>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={idEmpleado}
            onChange={(e) => setIdEmpleado(e.target.value)}
            placeholder="ID Empleado"
            className="w-32 px-3 py-2 border border-ink/20 bg-transparent text-sm outline-none focus:ring-2 focus:ring-cobalt"
          />
          <button
            type="button"
            onClick={ejecutarDemo}
            disabled={loading !== null}
            className="btn-ed btn-ed--ghost text-sm px-4 py-2"
          >
            {loading === "demo" ? (
              <span className="flex items-center gap-2">
                <FiLoader className="w-4 h-4 animate-spin" />
                Bloqueando...
              </span>
            ) : (
              "[ Ejecutar Demo ]"
            )}
          </button>
        </div>
      </div>

      <DataViewer data={resultado} />
    </div>
  );
}

// ─── Componente Principal ────────────────────────────────────────────────────

export default function AdminPanel() {
  const [activeSection, setActiveSection] = useState<AdminTab>("seguridad");

  const tabs = [
    { id: "seguridad" as const, label: "Seguridad DCL", icon: FiShield },
    { id: "backup" as const, label: "Backup / Export", icon: FiDatabase },
    { id: "concurrencia" as const, label: "Concurrencia", icon: FiLock },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-ink/10 pb-6">
        <h2 className="text-3xl font-bold text-ink font-display">
          Panel de Administración
        </h2>
        <p className="text-ink/60 mt-2 label-mono text-sm">
          Seguridad, mantenimiento y diagnóstico del sistema. CLOUD-ADMIN-SYS.
        </p>
      </div>

      {/* Tab selector */}
      <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm label-mono border transition-all ${
                isActive
                  ? "bg-ink text-paper border-ink"
                  : "border-ink/20 text-ink/70 hover:bg-ink/5 hover:text-ink"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active section */}
      {activeSection === "seguridad" && <SeguridadSection />}
      {activeSection === "backup" && <BackupSection />}
      {activeSection === "concurrencia" && <ConcurrenciaSection />}
    </motion.div>
  );
}
