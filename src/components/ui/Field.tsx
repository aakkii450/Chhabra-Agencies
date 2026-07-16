"use client";

import { cn } from "@/lib/utils";
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useId } from "react";

const inputCls =
  "w-full rounded-xl border border-line bg-charcoal px-4 py-2.5 text-sm text-cream placeholder:text-faint focus:border-ember focus:outline-none";

export function Field({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
        {required && <span className="text-ember"> *</span>}
      </label>
      {children(id)}
      {hint && !error && <p className="text-xs text-faint">{hint}</p>}
      {error && (
        <p className="text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput({
  label,
  hint,
  error,
  className,
  required,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(id) => (
        <input
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(inputCls, className)}
          {...rest}
        />
      )}
    </Field>
  );
}

export function SelectInput({
  label,
  hint,
  error,
  className,
  required,
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; error?: string }) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(id) => (
        <select
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(inputCls, "appearance-none", className)}
          {...rest}
        >
          {children}
        </select>
      )}
    </Field>
  );
}

export function TextArea({
  label,
  hint,
  error,
  className,
  required,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string; error?: string }) {
  return (
    <Field label={label} hint={hint} error={error} required={required}>
      {(id) => (
        <textarea
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          className={cn(inputCls, "min-h-24", className)}
          {...rest}
        />
      )}
    </Field>
  );
}
