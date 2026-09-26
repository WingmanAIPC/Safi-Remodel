"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useEffect, useId, useState, type ReactNode } from "react";
import { submitContact, type FormState } from "@/app/actions";
import { onContactReason, setContactReason, type ContactReason } from "@/lib/events";
import { FormAlert, FormSuccess, Honeypot, SubmitButton, TextAreaField, TextField } from "./Fields";

const REASONS: { id: ContactReason; label: string }[] = [
  { id: "general", label: "General inquiry" },
  { id: "press", label: "Press inquiry" },
  { id: "jobs", label: "Job application" },
];

const initial: FormState = { status: "idle" };

/** Switches the contact form to "Job application" and scrolls to it. */
export function ApplyButton({ className, children }: { className?: string; children: ReactNode }) {
  const lenis = useLenis();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        setContactReason("jobs");
        const target = document.getElementById("contact");
        if (!target) return;
        if (lenis) lenis.scrollTo(target, { offset: -110, duration: 1.2 });
        else target.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </button>
  );
}

export function ContactForm() {
  const [attempt, setAttempt] = useState(0);
  const [reason, setReason] = useState<ContactReason>("general");

  useEffect(() => onContactReason(setReason), []);

  return <Form key={attempt} reason={reason} onReason={setReason} onReset={() => setAttempt((n) => n + 1)} />;
}

function Form({ reason, onReason, onReset }: { reason: ContactReason; onReason: (r: ContactReason) => void; onReset: () => void }) {
  const [state, action] = useActionState(submitContact, initial);
  const [fileName, setFileName] = useState("");
  const fileId = useId();
  const v = state.values ?? {};
  const e = state.errors ?? {};
  const isJob = reason === "jobs";

  if (state.status === "success") {
    return <FormSuccess title={isJob ? "Application sent" : "Message sent"} message={state.message} onReset={onReset} />;
  }

  return (
    <form action={action} noValidate className="relative space-y-8">
      <Honeypot />
      <fieldset>
        <legend className="field-label mb-3">What are you getting in touch about?</legend>
        <div className="flex flex-wrap gap-2">
          {REASONS.map((r) => (
            <label
              key={r.id}
              className={`eyebrow cursor-pointer rounded-full border px-4 py-2.5 transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-tangerine ${
                reason === r.id ? "border-teal bg-teal text-white" : "border-teal/25 hover:border-tangerine hover:text-tangerine"
              }`}
            >
              <input
                type="radio"
                name="reason"
                value={r.id}
                checked={reason === r.id}
                onChange={() => onReason(r.id)}
                className="sr-only"
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <TextField name="name" label="Name" autoComplete="name" defaultValue={v.name} error={e.name} />
        <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={v.email} error={e.email} />
        <TextField name="phone" type="tel" label="Phone number" autoComplete="tel" defaultValue={v.phone} error={e.phone} className="sm:col-span-2" />
        <TextAreaField
          key={isJob ? "cover" : "message"}
          name="message"
          label={isJob ? "Cover letter" : "Your message"}
          placeholder={isJob ? "Tell us about you, and the role you\u2019re after" : "How can we help?"}
          defaultValue={v.message}
          error={e.message}
          className="sm:col-span-2"
        />
        <AnimatePresence initial={false}>
          {isJob && (
            <motion.div
              className="sm:col-span-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="field">
                <span className="field-label" id={`${fileId}-label`}>
                  Résumé
                </span>
                <label
                  htmlFor={fileId}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-dashed px-5 py-5 transition-colors hover:border-tangerine has-[:focus-visible]:border-tangerine ${
                    e.resume ? "border-burnt" : "border-teal/35"
                  }`}
                >
                  <span className="truncate text-[0.98rem]">{fileName || "Attach a PDF or Word doc (10 MB max)"}</span>
                  <span className="eyebrow shrink-0 rounded-full bg-teal px-3.5 py-2 text-white">Browse</span>
                  <input
                    id={fileId}
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx,.rtf,.txt,.pages"
                    className="sr-only"
                    aria-labelledby={`${fileId}-label`}
                    aria-invalid={e.resume ? true : undefined}
                    aria-describedby={e.resume ? `${fileId}-error` : undefined}
                    onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
                  />
                </label>
                {e.resume && (
                  <p id={`${fileId}-error`} className="field-error">
                    {e.resume}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <FormAlert state={state} />
      <SubmitButton pendingLabel={isJob ? "Sending application" : "Sending"}>{isJob ? "Apply now" : "Send message"}</SubmitButton>
    </form>
  );
}
