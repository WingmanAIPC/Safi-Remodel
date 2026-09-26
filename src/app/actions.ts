"use server";

import { eventTypes, site, timezone } from "@/lib/site";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_RESUME_BYTES = 10 * 1024 * 1024;
const RESUME_TYPES = /\.(pdf|docx?|rtf|txt|pages)$/i;

const text = (formData: FormData, key: string, max = 200) => {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
};

const validPhone = (value: string) => value.replace(/\D/g, "").length >= 10;

const isBot = (formData: FormData) => text(formData, "website").length > 0;

const failed = (errors: Record<string, string>, values: Record<string, string>): FormState => ({
  status: "error",
  message: "A few details need another look.",
  errors,
  values,
});

const deliveryError = (values: Record<string, string>): FormState => ({
  status: "error",
  message: `Something went wrong on our end. Please try again, or call us at ${site.phone}.`,
  values,
});

/**
 * Sends a submission to the Safi inbox through Resend when RESEND_API_KEY and
 * FORMS_TO_EMAIL are set; otherwise it is written to the server log.
 */
async function deliver(subject: string, fields: Record<string, string>, replyTo?: string, attachment?: File) {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO_EMAIL;

  if (!apiKey || !to) {
    console.info(
      `[safi forms] ${subject}\n${body}${attachment ? `\nAttachment: ${attachment.name} (${attachment.size} bytes)` : ""}`,
    );
    return;
  }

  const attachments = attachment
    ? [{ filename: attachment.name, content: Buffer.from(await attachment.arrayBuffer()).toString("base64") }]
    : undefined;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORMS_FROM_EMAIL ?? "Safi Website <onboarding@resend.dev>",
      to: to.split(",").map((address) => address.trim()),
      subject,
      text: body,
      reply_to: replyTo,
      attachments,
    }),
  });

  if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
}

export async function submitEventInquiry(_: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: "success", message: "Thank you for your inquiry. We\u2019ll be in touch shortly." };

  const values = {
    firstName: text(formData, "firstName"),
    lastName: text(formData, "lastName"),
    email: text(formData, "email"),
    phone: text(formData, "phone", 40),
    company: text(formData, "company"),
    date: text(formData, "date", 10),
    startTime: text(formData, "startTime", 10),
    endTime: text(formData, "endTime", 10),
    eventType: text(formData, "eventType", 60),
    guests: text(formData, "guests", 5),
    details: text(formData, "details", 4000),
  };

  const errors: Record<string, string> = {};
  if (!values.firstName) errors.firstName = "Please enter a first name.";
  if (!values.lastName) errors.lastName = "Please enter a last name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email.";
  if (!validPhone(values.phone)) errors.phone = "Please enter a valid phone number.";

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: timezone }).format(new Date());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) errors.date = "Please choose an event date.";
  else if (values.date < today) errors.date = "That date has already passed.";

  if (!values.startTime) errors.startTime = "Please choose a start time.";
  if (!(eventTypes as readonly string[]).includes(values.eventType)) errors.eventType = "Please choose a type of event.";

  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 500) errors.guests = "Please enter the number of people.";

  if (Object.keys(errors).length) return failed(errors, values);

  try {
    await deliver(
      `Private event inquiry: ${values.eventType}, ${values.date} (${values.guests} guests)`,
      {
        Name: `${values.firstName} ${values.lastName}`,
        Email: values.email,
        Phone: values.phone,
        Company: values.company,
        "Event date": values.date,
        "Start time": values.startTime,
        "End time": values.endTime,
        "Type of event": values.eventType,
        "Number of people": values.guests,
        "Additional information": values.details,
      },
      values.email,
    );
  } catch (error) {
    console.error("[safi forms] event inquiry failed", error);
    return deliveryError(values);
  }

  return {
    status: "success",
    message: `Thank you for your inquiry, ${values.firstName}. We\u2019ll be in touch shortly.`,
  };
}

export async function submitContact(_: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: "success", message: "Thank you for your inquiry. We\u2019ll be in touch shortly." };

  const reason = text(formData, "reason", 20);
  const isJob = reason === "jobs";
  const values = {
    reason,
    name: text(formData, "name"),
    email: text(formData, "email"),
    phone: text(formData, "phone", 40),
    message: text(formData, "message", 6000),
  };

  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email.";
  if (!validPhone(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!values.message) errors.message = isJob ? "Please add a short cover letter." : "Please enter your message.";

  const resume = formData.get("resume");
  const file = resume instanceof File && resume.size > 0 ? resume : undefined;
  if (isJob) {
    if (!file) errors.resume = "Please attach your résumé.";
    else if (file.size > MAX_RESUME_BYTES) errors.resume = "Please keep your résumé under 10 MB.";
    else if (!RESUME_TYPES.test(file.name)) errors.resume = "Please upload a PDF or Word document.";
  }

  if (Object.keys(errors).length) return failed(errors, values);

  const subjects: Record<string, string> = {
    jobs: `Job application: ${values.name}`,
    press: `Press inquiry: ${values.name}`,
    general: `General inquiry: ${values.name}`,
  };

  try {
    await deliver(
      subjects[reason] ?? subjects.general,
      {
        Name: values.name,
        Email: values.email,
        Phone: values.phone,
        [isJob ? "Cover letter" : "Message"]: values.message,
      },
      values.email,
      isJob ? file : undefined,
    );
  } catch (error) {
    console.error("[safi forms] contact failed", error);
    return deliveryError(values);
  }

  return {
    status: "success",
    message: isJob
      ? `Thanks for applying, ${values.name.split(" ")[0]}! We\u2019ll reach out if it\u2019s a fit.`
      : "Thank you for your inquiry. We\u2019ll be in touch shortly.",
  };
}

export async function subscribe(_: FormState, formData: FormData): Promise<FormState> {
  if (isBot(formData)) return { status: "success", message: "Thank you for signing up for email updates!" };

  const values = {
    firstName: text(formData, "firstName"),
    lastName: text(formData, "lastName"),
    email: text(formData, "email"),
  };

  const errors: Record<string, string> = {};
  if (!values.firstName) errors.firstName = "First name, please.";
  if (!values.lastName) errors.lastName = "Last name, please.";
  if (!EMAIL.test(values.email)) errors.email = "Please enter a valid email.";
  if (Object.keys(errors).length) return failed(errors, values);

  try {
    await deliver(
      `Email signup: ${values.firstName} ${values.lastName}`,
      { Name: `${values.firstName} ${values.lastName}`, Email: values.email },
      values.email,
    );
  } catch (error) {
    console.error("[safi forms] signup failed", error);
    return deliveryError(values);
  }

  return { status: "success", message: "Thank you for signing up for email updates!" };
}
