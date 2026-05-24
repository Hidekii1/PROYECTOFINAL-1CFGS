"use client";

import { useRef, useState, useTransition } from "react";
import { FiCpu, FiHash, FiMessageSquare } from "react-icons/fi";
import { sustitucionHardware } from "@/app/actions/intranet";
import {
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormInput,
  FormNotice,
  FormShell,
  FormSubmitButton,
  FormTextarea,
} from "./form-ui";

export default function SustitucionHardwareForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setFeedback(null);
    startTransition(async () => {
      const result = await sustitucionHardware(formData);
      setFeedback({
        type: result.success ? "success" : "error",
        message: result.message,
      });
      if (result.success) formRef.current?.reset();
    });
  };

  return (
    <FormShell>
      <FormHeader
        title="Sustitución de Hardware"
        description="Sustituye un equipo averiado por otro operativo del stock. Cierra la incidencia asociada."
      />

      <FormNotice icon={FiCpu} variant="info">
        El equipo antiguo pasará a EN_REPARACION y el nuevo será asignado al
        empleado.
      </FormNotice>

      <FormFeedbackBanner feedback={feedback} />

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="ID Incidencia" htmlFor="hw-id_incidencia">
            <FormInput
              id="hw-id_incidencia"
              name="id_incidencia"
              type="number"
              min={1}
              placeholder="Ej. 3"
              icon={FiHash}
            />
          </FormField>
          <FormField label="ID Empleado" htmlFor="hw-id_empleado">
            <FormInput
              id="hw-id_empleado"
              name="id_empleado"
              type="number"
              min={1}
              placeholder="Ej. 12"
              icon={FiHash}
            />
          </FormField>
          <FormField label="ID Equipo Averiado" htmlFor="hw-id_equipo_viejo">
            <FormInput
              id="hw-id_equipo_viejo"
              name="id_equipo_viejo"
              type="number"
              min={1}
              placeholder="Ej. 7"
              icon={FiHash}
            />
          </FormField>
          <FormField
            label="ID Equipo Nuevo (Stock)"
            htmlFor="hw-id_equipo_nuevo_stock"
          >
            <FormInput
              id="hw-id_equipo_nuevo_stock"
              name="id_equipo_nuevo_stock"
              type="number"
              min={1}
              placeholder="Ej. 22"
              icon={FiHash}
            />
          </FormField>
        </div>

        <FormField label="Resolución / Descripción" htmlFor="hw-resolucion">
          <FormTextarea
            id="hw-resolucion"
            name="resolucion"
            placeholder="Ej. Equipo sustituido por fallo en disco duro"
            icon={FiMessageSquare}
          />
        </FormField>

        <FormSubmitButton disabled={isPending}>
          Ejecutar Sustitución
        </FormSubmitButton>
      </form>
    </FormShell>
  );
}
