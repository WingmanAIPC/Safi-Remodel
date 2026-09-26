import { hours, timezone, type DayHours } from "./site";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatTime(minutes: number) {
  const hour24 = Math.floor(minutes / 60) % 24;
  const minute = minutes % 60;
  const hour12 = ((hour24 + 11) % 12) + 1;
  const suffix = hour24 >= 12 ? "pm" : "am";
  return minute ? `${hour12}:${String(minute).padStart(2, "0")}${suffix}` : `${hour12}${suffix}`;
}

/** "4 – 11pm", "11am – 2pm", or "Closed". */
export function formatRange(day: DayHours) {
  if (day.open === null || day.close === null) return "Closed";
  const sameHalf = day.open >= 12 * 60 === day.close >= 12 * 60;
  const open = sameHalf ? formatTime(day.open).replace(/am|pm/, "") : formatTime(day.open);
  return `${open} – ${formatTime(day.close)}`;
}

export function nowInCincinnati(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "0";
  return {
    day: WEEKDAYS.indexOf(get("weekday")),
    minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")),
  };
}

export type OpenStatus = {
  isOpen: boolean;
  headline: string;
  detail: string;
  today: number;
};

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = nowInCincinnati(date);
  const byDay = (d: number) => hours.find((entry) => entry.day === d)!;
  const today = byDay(day);

  if (today.open !== null && today.close !== null) {
    if (minutes >= today.open && minutes < today.close) {
      return { isOpen: true, headline: "Open now", detail: `until ${formatTime(today.close)}`, today: day };
    }
    if (minutes < today.open) {
      return { isOpen: false, headline: "Opens today", detail: `at ${formatTime(today.open)}`, today: day };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const next = byDay((day + offset) % 7);
    if (next.open === null) continue;
    const when = offset === 1 ? "tomorrow" : next.label;
    return { isOpen: false, headline: "Closed now", detail: `opens ${when} at ${formatTime(next.open)}`, today: day };
  }

  return { isOpen: false, headline: "Closed", detail: "", today: day };
}
