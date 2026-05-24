"use client";

import { useRef, useState, useTransition } from "react";
import {
  FiAtSign,
  FiBriefcase,
  FiCreditCard,
  FiMail,
  FiUser,
} from "react-icons/fi";
import { contratarEmpleado } from "@/app/actions/intranet";
import {
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormInput,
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

const PUESTOS = [
  { id: 1, label: "Director/a General" },
  { id: 2, label: "Desarrollador/a Senior" },
  { id: 3, label: "Desarrollador/a Junior" },
  { id: 4, label: "Arquitecto/a de Software" },
  { id: 5, label: "Administrador/a de Sistemas" },
  { id: 6, label: "Ingeniero/a DevOps" },
  { id: 7, label: "Diseñador/a UX/UI" },
  { id: 8, label: "Product Manager" },
  { id: 9, label: "Comercial" },
  { id: 10, label: "Técnico/a de Soporte" },
  { id: 11, label: "Responsable de RRHH" },
  { id: 12, label: "Analista Financiero/a" },
  { id: 13, label: "Responsable de Marketing" },
];

export default function HireForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setFeedback(null);
    startTransition(async () => {
      const result = await contratarEmpleado(formData);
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
        title="Nueva Contratación"
        description="Completa todos los datos para registrar al nuevo empleado en el sistema."
      />

      <FormFeedbackBanner feedback={feedback} />

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Nombre" htmlFor="hire-nombre">
            <FormInput
              id="hire-nombre"
              name="nombre"
              placeholder="Ej. Carlos"
              icon={FiUser}
            />
          </FormField>
          <FormField label="Apellidos" htmlFor="hire-apellidos">
            <FormInput
              id="hire-apellidos"
              name="apellidos"
              placeholder="Ej. García López"
              icon={FiUser}
            />
          </FormField>
          <FormField label="DNI / NIF" htmlFor="hire-dni">
            <FormInput
              id="hire-dni"
              name="dni"
              placeholder="Ej. 12345678A"
              icon={FiCreditCard}
            />
          </FormField>
          <FormField label="Email corporativo" htmlFor="hire-email_corporativo">
            <FormInput
              id="hire-email_corporativo"
              name="email_corporativo"
              type="email"
              placeholder="c.garcia@empresa.com"
              icon={FiMail}
            />
          </FormField>
          <FormField label="Nombre de usuario" htmlFor="hire-username">
            <FormInput
              id="hire-username"
              name="username"
              placeholder="Ej. cgarcia"
              icon={FiAtSign}
            />
          </FormField>
        </div>

        <FormField label="Departamento" htmlFor="hire-id_departamento">
          <FormSelect
            id="hire-id_departamento"
            name="id_departamento"
            placeholder="Selecciona un departamento…"
            icon={FiBriefcase}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.id} — {dept.label}
              </option>
            ))}
          </FormSelect>
        </FormField>

        <FormField label="Puesto" htmlFor="hire-id_puesto">
          <FormSelect
            id="hire-id_puesto"
            name="id_puesto"
            placeholder="Selecciona un puesto…"
            icon={FiUser}
          >
            {PUESTOS.map((puesto) => (
              <option key={puesto.id} value={puesto.id}>
                {puesto.id} — {puesto.label}
              </option>
            ))}
          </FormSelect>
        </FormField>

        <FormSubmitButton disabled={isPending}>
          Completar Contratación
        </FormSubmitButton>
      </form>
    </FormShell>
  );
}
