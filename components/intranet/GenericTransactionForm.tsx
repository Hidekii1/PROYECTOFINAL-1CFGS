"use client";

import { useRef, useState, useTransition } from "react";
import type { ResultadoTransaccion } from "@/types/intranet";
import {
  type ButtonVariant,
  type FieldConfig,
  FormFeedbackBanner,
  FormField,
  FormHeader,
  FormShell,
  FormSubmitButton,
  formInputClass,
  formSelectClass,
  formTextareaClass,
} from "./form-ui";

export type { FieldConfig };

export interface GenericTransactionFormProps {
  title: string;
  description: string;
  fields: FieldConfig[];
  action: (formData: FormData) => Promise<ResultadoTransaccion>;
  buttonLabel: string;
  buttonVariant?: ButtonVariant;
}

export default function GenericTransactionForm({
  title,
  description,
  fields,
  action,
  buttonLabel,
  buttonVariant = "primary",
}: GenericTransactionFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    setFeedback(null);
    startTransition(async () => {
      const result = await action(formData);
      setFeedback({
        type: result.success ? "success" : "error",
        message: result.message,
      });
      if (result.success) formRef.current?.reset();
    });
  };

  return (
    <FormShell>
      <FormHeader title={title} description={description} />
      <FormFeedbackBanner feedback={feedback} />

      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map((field) => (
            <FormField
              key={field.name}
              label={field.label}
              htmlFor={`form-${field.name}`}
              className={field.type === "textarea" ? "sm:col-span-2" : ""}
            >
              {field.type === "select" ? (
                <select
                  id={`form-${field.name}`}
                  name={field.name}
                  required={field.required !== false}
                  defaultValue=""
                  className={formSelectClass}
                >
                  <option value="" disabled>
                    Seleccionar…
                  </option>
                  {field.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={`form-${field.name}`}
                  name={field.name}
                  placeholder={field.placeholder}
                  required={field.required !== false}
                  rows={3}
                  className={formTextareaClass}
                />
              ) : (
                <input
                  id={`form-${field.name}`}
                  name={field.name}
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  required={field.required !== false}
                  min={field.type === "number" ? 1 : undefined}
                  className={formInputClass}
                />
              )}
            </FormField>
          ))}
        </div>

        <FormSubmitButton variant={buttonVariant} disabled={isPending}>
          {buttonLabel}
        </FormSubmitButton>
      </form>
    </FormShell>
  );
}
