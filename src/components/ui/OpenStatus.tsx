"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/hours";

type OpenStatusProps = {
  className?: string;
  /** "pill" for the chip style, "inline" for plain text. */
  variant?: "pill" | "inline";
};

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

export function OpenStatus({ className = "", variant = "pill" }: OpenStatusProps) {
  const status = useOpenStatus();
  const text = status ? `${status.headline}${status.detail ? ` · ${status.detail}` : ""}` : "Wed – Sun";

  return (
    <span
      className={`${variant === "pill" ? "inline-flex max-w-full items-center gap-2.5 rounded-full border border-current/30 px-3.5 py-2" : "inline-flex max-w-full items-center gap-2"} eyebrow ${className}`}
      aria-live="polite"
    >
      <span className="relative flex size-2 shrink-0">
        {status?.isOpen && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-tangerine opacity-75" />
        )}
        <span
          className={`relative inline-flex size-2 rounded-full ${status?.isOpen ? "bg-tangerine" : "border border-current"}`}
        />
      </span>
      <span className="min-w-0 truncate" suppressHydrationWarning>{text}</span>
    </span>
  );
}
