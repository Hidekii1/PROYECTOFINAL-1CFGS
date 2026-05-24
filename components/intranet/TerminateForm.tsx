"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, useTransition } from "react";
import {
  FiAlertTriangle,
  FiHash,
  FiLoader,
  FiUserMinus,
  FiX,
} from "react-icons/fi";
import { darDeBajaEmpleado } from "@/app/actions/intranet";
import {
  FormActionButton,
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormInput,
  FormNotice,
  FormShell,
  FormSubmitButton,
} from "./form-ui";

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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/20 backdrop-blur-sm"
        onClick={onCancel}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm bg-paper border border-ink/20 p-6"
        >
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-ink" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-ink" />

          <button
            type="button"
            onClick={onCancel}
            className="absolute top-4 right-4 p-1.5 text-ink/40 hover:text-ink hover:bg-ink/5 transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>

          <div className="w-12 h-12 bg-red-50 border border-red-200 flex items-center justify-center mb-4">
            <FiAlertTriangle className="w-6 h-6 text-red-500" />
          </div>

          <h4 className="text-base font-display text-ink mb-1">
            Confirmar baja del empleado
          </h4>
          <p className="text-sm text-ink/60 label-mono mb-6">
            Estás a punto de dar de baja al empleado con ID{" "}
            <span className="font-bold text-ink">#{employeeId}</span>. Esta
            acción no se puede deshacer fácilmente.
          </p>

          <div className="flex gap-3">
            <FormActionButton
              variant="secondary"
              disabled={isPending}
              onClick={onCancel}
            >
              Cancelar
            </FormActionButton>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onConfirm}
              disabled={isPending}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm label-mono border border-red-500 text-red-600 hover:bg-red-50 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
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

export default function TerminateForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();
  const [showModal, setShowModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<FormData | null>(null);

  const handlePreSubmit = (formData: FormData) => {
    setPendingFormData(formData);
    setShowModal(true);
  };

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
      {showModal && pendingFormData && (
        <ConfirmModal
          employeeId={pendingFormData.get("id_empleado") as string}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          isPending={isPending}
        />
      )}

      <FormShell>
        <FormHeader
          title="Baja de Empleado"
          description="Introduce el ID del empleado que deseas dar de baja. Se pedirá confirmación."
        />

        <FormNotice icon={FiAlertTriangle} variant="danger">
          Zona crítica — esta operación eliminará el acceso del empleado al
          sistema y notificará al departamento de RRHH.
        </FormNotice>

        <FormFeedbackBanner feedback={feedback} />

        <form ref={formRef} action={handlePreSubmit} className="space-y-4">
          <FormField label="ID del Empleado" htmlFor="terminate-id_empleado">
            <FormInput
              id="terminate-id_empleado"
              name="id_empleado"
              type="number"
              min={1}
              placeholder="Ej. 42"
              icon={FiHash}
            />
          </FormField>

          <FormSubmitButton variant="danger" disabled={isPending}>
            <>
              <FiUserMinus className="w-4 h-4" />
              Procesar Baja
            </>
          </FormSubmitButton>
        </form>
      </FormShell>
    </>
  );
}
