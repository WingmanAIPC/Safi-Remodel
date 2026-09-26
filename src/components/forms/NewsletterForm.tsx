"use client";

import { useActionState } from "react";
import { subscribe, type FormState } from "@/app/actions";
import { FormAlert, FormSuccess, Honeypot, SubmitButton, TextField } from "./Fields";

const initial: FormState = { status: "idle" };

export function NewsletterForm() {
  const [state, action] = useActionState(subscribe, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return <FormSuccess title="You're on the list" message={state.message} />;
  }

  return (
    <form action={action} noValidate className="relative space-y-6">
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="firstName" label="First name" autoComplete="given-name" defaultValue={v.firstName} error={e.firstName} />
        <TextField name="lastName" label="Last name" autoComplete="family-name" defaultValue={v.lastName} error={e.lastName} />
        <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={v.email} error={e.email} className="sm:col-span-2" />
      </div>
      <FormAlert state={state} />
      <SubmitButton className="btn-tangerine" pendingLabel="Signing up">
        Sign me up
      </SubmitButton>
    </form>
  );
}
