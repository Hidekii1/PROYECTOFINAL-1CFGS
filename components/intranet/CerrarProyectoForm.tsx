"use client";

import { useRef, useState, useTransition } from "react";
import { FiHash, FiTarget } from "react-icons/fi";
import { cerrarProyecto } from "@/app/actions/intranet";
import {
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormInput,
  FormNotice,
  FormShell,
  FormSubmitButton,
} from "./form-ui";

export default function CerrarProyectoForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setFeedback(null);
    startTransition(async () => {
      const result = await cerrarProyecto(formData);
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
        title="Cerrar Proyecto"
        description="Finaliza un proyecto, libera los recursos humanos asignados y registra la fecha de cierre."
      />

      <FormNotice icon={FiTarget} variant="info">
        Los empleados asignados serán liberados y el proyecto pasará a estado
        FINALIZADO.
      </FormNotice>

      <FormFeedbackBanner feedback={feedback} />

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <FormField label="ID del Proyecto" htmlFor="close-project-id">
          <FormInput
            id="close-project-id"
            name="id_proyecto"
            type="number"
            min={1}
            placeholder="Ej. 5"
            icon={FiHash}
          />
        </FormField>

        <FormSubmitButton disabled={isPending}>Cerrar Proyecto</FormSubmitButton>
      </form>
    </FormShell>
  );
}
