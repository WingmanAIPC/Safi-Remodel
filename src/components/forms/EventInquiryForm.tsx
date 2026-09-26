"use client";

import { useActionState, useState } from "react";
import { submitEventInquiry, type FormState } from "@/app/actions";
import { ArrowUpRight } from "@/components/ui/Icons";
import { eventTypes, site } from "@/lib/site";
import { FormAlert, FormSuccess, Honeypot, SelectField, SubmitButton, TextAreaField, TextField } from "./Fields";

const TIMES = Array.from({ length: 32 }, (_, i) => {
  const minutes = 8 * 60 + i * 30;
  const hour24 = Math.floor(minutes / 60);
  const hour12 = ((hour24 + 11) % 12) + 1;
  return `${hour12}:${minutes % 60 === 0 ? "00" : "30"} ${hour24 >= 12 ? "PM" : "AM"}`;
});

const initial: FormState = { status: "idle" };

export function EventInquiryForm() {
  const [attempt, setAttempt] = useState(0);
  return <InquiryForm key={attempt} onReset={() => setAttempt((n) => n + 1)} />;
}

function InquiryForm({ onReset }: { onReset: () => void }) {
  const [state, action] = useActionState(submitEventInquiry, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return <FormSuccess title="Inquiry received" message={state.message} onReset={onReset} resetLabel="Plan another event" />;
  }

  return (
    <form action={action} noValidate className="relative space-y-7">
      <p className="text-[0.98rem] leading-relaxed text-teal/75">
        Book in advance to make sure we have enough space saved for you and your lovely guests. Want the details first?{" "}
        <a href={site.links.eventKit} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-burnt underline-offset-4 hover:underline">
          View the event kit <ArrowUpRight size={12} />
        </a>
      </p>
      <Honeypot />
      <div className="grid gap-7 sm:grid-cols-2">
        <TextField name="firstName" label="First name" autoComplete="given-name" defaultValue={v.firstName} error={e.firstName} />
        <TextField name="lastName" label="Last name" autoComplete="family-name" defaultValue={v.lastName} error={e.lastName} />
        <TextField name="email" type="email" label="Email" autoComplete="email" defaultValue={v.email} error={e.email} />
        <TextField name="phone" type="tel" label="Phone number" autoComplete="tel" defaultValue={v.phone} error={e.phone} />
        <TextField name="company" label="Company" optional autoComplete="organization" defaultValue={v.company} className="sm:col-span-2" />
        <TextField name="date" type="date" label="Event date" defaultValue={v.date} error={e.date} />
        <TextField name="guests" type="number" inputMode="numeric" min={1} max={500} label="Number of people" defaultValue={v.guests} error={e.guests} />
        <SelectField name="startTime" label="Start time" placeholder="Choose a time" options={TIMES} defaultValue={v.startTime ?? ""} error={e.startTime} />
        <SelectField name="endTime" label="End time" optional placeholder="Choose a time" options={TIMES} defaultValue={v.endTime ?? ""} />
        <SelectField
          name="eventType"
          label="Type of event"
          placeholder="Choose one"
          options={eventTypes}
          defaultValue={v.eventType ?? ""}
          error={e.eventType}
          className="sm:col-span-2"
        />
        <TextAreaField name="details" label="Additional information" optional defaultValue={v.details} className="sm:col-span-2" placeholder="Menu wishes, budget, anything we should know" />
      </div>
      <FormAlert state={state} />
      <div className="flex flex-wrap items-center gap-5">
        <SubmitButton pendingLabel="Sending">Send inquiry</SubmitButton>
        <a href={site.phoneHref} className="eyebrow link-u text-teal/70">
          Or call {site.phone}
        </a>
      </div>
    </form>
  );
}
