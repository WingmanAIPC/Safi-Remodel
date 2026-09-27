"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/hours";

type OpenStatusProps = {
  className?: string;
  /** "pill" for the chip style, "inline" for plain text. */
  variant?: "pill" | "inline";
  /** Turns the status into a link, alternating every few seconds with a "Check hours" prompt. */
  href?: string;
};

const CYCLE_MS = 5000;

export function useOpenStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

export function OpenStatus({ className = "", variant = "pill", href }: OpenStatusProps) {
  const status = useOpenStatus();
  const text = status ? `${status.headline}${status.detail ? ` · ${status.detail}` : ""}` : "Wed – Sun";
  const [prompt, setPrompt] = useState(false);

  useEffect(() => {
    if (!href) return;
    const id = window.setInterval(() => setPrompt((value) => !value), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [href]);

  const classes = `${variant === "pill" ? "inline-flex max-w-full items-center gap-2.5 rounded-full border border-current/30 px-3.5 py-2" : "inline-flex max-w-full items-center gap-2"} eyebrow ${className}`;

  const dot = (
    <span className="relative flex size-2 shrink-0">
      {status?.isOpen && (
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-tangerine opacity-75" />
      )}
      <span
        className={`relative inline-flex size-2 rounded-full ${status?.isOpen ? "bg-tangerine" : "border border-current"}`}
      />
    </span>
  );

  if (href) {
    const roll = "col-start-1 row-start-1 truncate transition-[translate,opacity] duration-700 ease-[var(--ease-out-expo)]";
    return (
      <a
        href={href}
        className={`${classes} transition-colors hover:border-tangerine hover:text-white`}
        aria-label={`${text}. Check hours and location`}
      >
        {dot}
        <span aria-hidden className="grid min-w-0 overflow-hidden">
          <span className={`${roll} ${prompt ? "-translate-y-full opacity-0" : ""}`} suppressHydrationWarning>
            {text}
          </span>
          <span className={`${roll} ${prompt ? "" : "translate-y-full opacity-0"}`}>Check hours →</span>
        </span>
      </a>
    );
  }

  return (
    <span className={classes} aria-live="polite">
      {dot}
      <span className="min-w-0 truncate" suppressHydrationWarning>{text}</span>
    </span>
  );
}
