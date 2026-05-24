"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { FiAlertCircle, FiCheckCircle, FiLoader } from "react-icons/fi";

export type FormFeedback = {
  type: "success" | "error";
  message: string;
} | null;

export interface FieldConfig {
  name: string;
  label: string;
  type?: "text" | "number" | "select" | "textarea";
  placeholder?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
}

export type ButtonVariant = "primary" | "danger" | "secondary";

export const formLabelClass =
  "text-[10px] uppercase label-mono text-ink/50";

export const formInputClass =
  "w-full px-4 py-2.5 text-sm label-mono bg-paper border border-ink/20 text-ink placeholder:text-ink/40 outline-none focus:border-cobalt transition-colors";

export const formInputWithIconClass =
  "w-full pl-10 pr-4 py-2.5 text-sm label-mono bg-paper border border-ink/20 text-ink placeholder:text-ink/40 outline-none focus:border-cobalt transition-colors";

export const formSelectClass =
  "w-full px-4 py-2.5 text-sm label-mono appearance-none bg-paper border border-ink/20 text-ink outline-none focus:border-cobalt transition-colors";

export const formSelectWithIconClass =
  "w-full pl-10 pr-4 py-2.5 text-sm label-mono appearance-none bg-paper border border-ink/20 text-ink outline-none focus:border-cobalt transition-colors";

export const formTextareaClass =
  "w-full px-4 py-2.5 text-sm label-mono resize-none bg-paper border border-ink/20 text-ink placeholder:text-ink/40 outline-none focus:border-cobalt transition-colors";

export const formTextareaWithIconClass =
  "w-full pl-10 pr-4 py-2.5 text-sm label-mono resize-none bg-paper border border-ink/20 text-ink placeholder:text-ink/40 outline-none focus:border-cobalt transition-colors";

const buttonVariantClass: Record<ButtonVariant, string> = {
  primary: "border border-ink bg-ink text-paper hover:bg-ink/90",
  danger: "border border-red-500 text-red-600 hover:bg-red-50",
  secondary:
    "border border-ink/20 text-ink/70 hover:bg-ink/5 hover:text-ink",
};

export function FormShell({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-5"
    >
      {children}
    </motion.div>
  );
}

export function FormHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-ink/10 pb-4">
      <h3 className="text-xl font-display text-ink">{title}</h3>
      <p className="mt-1 text-sm text-ink/60 label-mono">{description}</p>
    </div>
  );
}

export function FormFeedbackBanner({ feedback }: { feedback: FormFeedback }) {
  if (!feedback) return null;
  const isSuccess = feedback.type === "success";
  return (
    <AnimatePresence>
      <motion.div
        key={feedback.message}
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        className={`flex items-start gap-3 px-4 py-3 border text-sm label-mono ${
          isSuccess
            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
            : "bg-red-50 text-red-600 border-red-200"
        }`}
      >
        {isSuccess ? (
          <FiCheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
        ) : (
          <FiAlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
        )}
        <span>{feedback.message}</span>
      </motion.div>
    </AnimatePresence>
  );
}

export function FormNotice({
  icon: Icon,
  children,
  variant = "info",
}: {
  icon: ElementType;
  children: ReactNode;
  variant?: "info" | "warning" | "danger";
}) {
  const styles = {
    info: "border-cobalt/30 bg-cobalt/5 text-ink/70",
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    danger: "border-red-200 bg-red-50 text-red-600",
  };
  const iconStyles = {
    info: "text-cobalt",
    warning: "text-amber-600",
    danger: "text-red-500",
  };

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 border text-xs label-mono ${styles[variant]}`}
    >
      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${iconStyles[variant]}`} />
      <p>{children}</p>
    </div>
  );
}

export function FormField({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className={formLabelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function FormInput({
  id,
  name,
  type = "text",
  placeholder,
  required = true,
  min,
  icon: Icon,
}: {
  id: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: number;
  icon?: ElementType;
}) {
  const inputClass = Icon ? formInputWithIconClass : formInputClass;

  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 pointer-events-none" />
      )}
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        min={min}
        className={inputClass}
      />
    </div>
  );
}

export function FormSelect({
  id,
  name,
  required = true,
  defaultValue = "",
  placeholder,
  icon: Icon,
  children,
}: {
  id: string;
  name: string;
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
  icon?: ElementType;
  children: ReactNode;
}) {
  const selectClass = Icon ? formSelectWithIconClass : formSelectClass;

  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 pointer-events-none" />
      )}
      <select
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className={selectClass}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
    </div>
  );
}

export function FormTextarea({
  id,
  name,
  placeholder,
  required = true,
  rows = 3,
  icon: Icon,
}: {
  id: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  icon?: ElementType;
}) {
  const textareaClass = Icon ? formTextareaWithIconClass : formTextareaClass;

  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3.5 top-3 w-4 h-4 text-ink/40 pointer-events-none" />
      )}
      <textarea
        id={id}
        name={name}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={textareaClass}
      />
    </div>
  );
}

export function FormSubmitButton({
  variant = "primary",
  disabled,
  children,
}: {
  variant?: ButtonVariant;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <motion.button
      type="submit"
      disabled={disabled}
      whileTap={{ scale: 0.98 }}
      className={`w-full flex items-center justify-center gap-2 px-6 py-2.5 text-sm label-mono disabled:opacity-60 disabled:cursor-not-allowed transition-colors ${buttonVariantClass[variant]}`}
    >
      {disabled ? (
        <>
          <FiLoader className="w-4 h-4 animate-spin" />
          Procesando…
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}

export function FormActionButton({
  variant = "secondary",
  disabled,
  onClick,
  children,
}: {
  variant?: ButtonVariant;
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm label-mono disabled:opacity-50 transition-colors ${buttonVariantClass[variant]}`}
    >
      {children}
    </button>
  );
}
