"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/actions";

type BaseProps = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
};

function Label({ htmlFor, label, optional }: { htmlFor: string; label: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="field-label">
      {label}
      {optional && <span className="ml-1.5 tracking-[0.08em] normal-case opacity-60">(optional)</span>}
    </label>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          id={id}
          className="field-error"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function TextField({
  name,
  label,
  error,
  optional,
  className = "",
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={`field ${className}`}>
      <Label htmlFor={id} label={label} optional={optional} />
      <input
        id={id}
        name={name}
        className="field-input"
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

export function TextAreaField({
  name,
  label,
  error,
  optional,
  className = "",
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={`field ${className}`}>
      <Label htmlFor={id} label={label} optional={optional} />
      <textarea
        id={id}
        name={name}
        className="field-input"
        rows={4}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  error,
  optional,
  className = "",
  placeholder,
  options,
  ...props
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement> & { placeholder: string; options: readonly string[] }) {
  const id = useId();
  return (
    <div className={`field ${className}`}>
      <Label htmlFor={id} label={label} optional={optional} />
      <select
        id={id}
        name={name}
        className="field-input"
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

export function Honeypot() {
  return (
    <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field blank
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ children, pendingLabel = "Sending", className = "btn-tangerine" }: { children: ReactNode; pendingLabel?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`btn ${className}`}>
      <span className="roll">
        <span>{pending ? `${pendingLabel}…` : children}</span>
        <span aria-hidden>{pending ? `${pendingLabel}…` : children}</span>
      </span>
      {pending && <span className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />}
    </button>
  );
}

export function FormAlert({ state }: { state: FormState }) {
  return (
    <div aria-live="polite" className="min-h-0">
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl border border-burnt/40 px-4 py-3 text-sm text-burnt">
          {state.message}
        </p>
      )}
    </div>
  );
}

export function FormSuccess({ title, message, onReset, resetLabel = "Send another" }: { title: string; message?: string; onReset?: () => void; resetLabel?: string }) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-start gap-5 py-6"
    >
      <span className="flex size-14 items-center justify-center rounded-full bg-tangerine text-white">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <motion.path
            d="M4 12.5 9.5 18 20 6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </svg>
      </span>
      <p className="display text-[2.2rem] leading-none">{title}</p>
      {message && <p className="max-w-md opacity-80">{message}</p>}
      {onReset && (
        <button type="button" onClick={onReset} className="eyebrow link-u mt-2">
          {resetLabel}
        </button>
      )}
    </motion.div>
  );
}
