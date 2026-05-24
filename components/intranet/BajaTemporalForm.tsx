"use client";

import { useRef, useState, useTransition } from "react";
import { FiClock, FiHash } from "react-icons/fi";
import { bajaTemporal } from "@/app/actions/intranet";
import {
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormInput,
  FormNotice,
  FormShell,
  FormSubmitButton,
} from "./form-ui";

export default function BajaTemporalForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setFeedback(null);
    startTransition(async () => {
      const result = await bajaTemporal(formData);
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
        title="Baja Temporal"
        description="Aplica una baja temporal al empleado. Se bloqueará su acceso y se liberarán sus proyectos."
      />

      <FormNotice icon={FiClock} variant="warning">
        La cuenta del empleado será bloqueada temporalmente. Puede reactivarse
        posteriormente.
      </FormNotice>

      <FormFeedbackBanner feedback={feedback} />

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <FormField label="ID del Empleado" htmlFor="baja-id_empleado">
          <FormInput
            id="baja-id_empleado"
            name="id_empleado"
            type="number"
            min={1}
            placeholder="Ej. 15"
            icon={FiHash}
          />
        </FormField>

        <FormSubmitButton disabled={isPending}>
          Aplicar Baja Temporal
        </FormSubmitButton>
      </form>
    </FormShell>
  );
}
