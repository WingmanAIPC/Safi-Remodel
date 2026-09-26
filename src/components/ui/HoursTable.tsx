"use client";

import { formatRange } from "@/lib/hours";
import { hours } from "@/lib/site";
import { useOpenStatus } from "./OpenStatus";

export function HoursTable({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const status = useOpenStatus();

  return (
    <table className={`w-full ${className}`}>
      <caption className="sr-only">Bar hours</caption>
      <tbody>
        {hours.map((day) => {
          const today = status?.today === day.day;
          const closed = day.open === null;
          return (
            <tr
              key={day.day}
              className={`border-b border-current/12 transition-colors ${today ? "text-tangerine" : closed ? "opacity-55" : ""}`}
              aria-current={today ? "date" : undefined}
            >
              <th scope="row" className={`text-left font-normal ${compact ? "py-1.5" : "py-3.5"}`}>
                <span className={compact ? "text-sm" : "display text-[1.4rem]"}>{compact ? day.short : day.label}</span>
                {today && !compact && <span className="eyebrow ml-3 align-middle text-[0.6rem]">Today</span>}
              </th>
              <td className={`text-right font-mono ${compact ? "py-1.5 text-xs" : "py-3.5 text-sm"}`}>{formatRange(day)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
