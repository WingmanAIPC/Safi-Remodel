"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useMemo, type ReactNode } from "react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  const options = useMemo(
    () => ({
      lerp: 0.085,
      smoothWheel: !reduced,
      anchors: reduced ? { immediate: true } : { duration: 1.6 },
      allowNestedScroll: true,
    }),
    [reduced],
  );

  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
}
