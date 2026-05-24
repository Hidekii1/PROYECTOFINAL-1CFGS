"use client";

import { useRef, useState, useTransition } from "react";
import { FiArrowRight, FiBriefcase, FiHash } from "react-icons/fi";
import { transferirEmpleado } from "@/app/actions/intranet";
import {
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormInput,
  FormNotice,
  FormSelect,
  FormShell,
  FormSubmitButton,
} from "./form-ui";

const DEPARTMENTS = [
  { id: 1, label: "Dirección General" },
  { id: 2, label: "Ingeniería de Software" },
  { id: 3, label: "Infraestructura & Cloud" },
  { id: 4, label: "Producto & Diseño" },
  { id: 5, label: "Ventas & Comercial" },
  { id: 6, label: "Marketing & Comunicación" },
  { id: 7, label: "Recursos Humanos" },
  { id: 8, label: "Finanzas & Contabilidad" },
  { id: 9, label: "Operaciones" },
  { id: 10, label: "Soporte al Cliente" },
];

export default function TransferForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setFeedback(null);
    startTransition(async () => {
      const result = await transferirEmpleado(formData);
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
        title="Transferencia de Departamento"
        description="Reasigna a un empleado a otro departamento de la organización."
      />

      <FormNotice icon={FiBriefcase} variant="warning">
        <span className="inline-flex items-center gap-2">
          Departamento actual
          <FiArrowRight className="w-3.5 h-3.5" />
          Nuevo departamento
        </span>
      </FormNotice>

      <FormFeedbackBanner feedback={feedback} />

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <FormField label="ID del Empleado" htmlFor="transfer-id_empleado">
          <FormInput
            id="transfer-id_empleado"
            name="id_empleado"
            type="number"
            min={1}
            placeholder="Ej. 42"
            icon={FiHash}
          />
        </FormField>

        <FormField label="Nuevo Departamento" htmlFor="transfer-id_departamento">
          <FormSelect
            id="transfer-id_departamento"
            name="id_departamento"
            placeholder="Selecciona el departamento destino…"
            icon={FiBriefcase}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.id} — {dept.label}
              </option>
            ))}
          </FormSelect>
        </FormField>

        <FormSubmitButton disabled={isPending}>
          Transferir Empleado
        </FormSubmitButton>
      </form>
    </FormShell>
  );
}
