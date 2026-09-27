"use client";

import { useEffect, useRef } from "react";

const TEAL = "rgb(7, 72, 75)";

/** Opaque colors only; anything see-through is skipped so the tint comes from the section behind it. */
function solid(color: string) {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return false;
  const alpha = match[1].split(/[\s,/]+/).filter(Boolean)[3];
  return alpha === undefined || Number(alpha) >= 0.9;
}

/**
 * Safari 26 ignores theme-color and paints its status bar with the background of the sticky or fixed
 * element touching the top edge (it must be over 10px tall and near full width). This strip is that
 * element, and it takes on the color of whichever full-width section is currently at the top.
 */
export function StatusBarTint() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = ref.current;
    if (!strip) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const minWidth = window.innerWidth * 0.95;
      const probeY = strip.offsetHeight + 2;
      const stack = document.elementsFromPoint(window.innerWidth / 2, probeY);
      const target = stack.find((el) => el !== strip && !el.closest("header, .grain"));
      let color = TEAL;
      for (let el: Element | null = target ?? null; el && el !== document.documentElement; el = el.parentElement) {
        if (el.getBoundingClientRect().width < minWidth) continue;
        const bg = getComputedStyle(el).backgroundColor;
        if (solid(bg)) {
          color = bg;
          break;
        }
      }
      if (strip.style.backgroundColor !== color) strip.style.backgroundColor = color;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none sticky top-0 z-[101] -mb-3 h-3 w-full lg:hidden"
      style={{ backgroundColor: TEAL }}
    />
  );
}
