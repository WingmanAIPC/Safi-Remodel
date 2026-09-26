"use client";

import { useMotionValueEvent, useReducedMotion, useScroll, useSpring, useVelocity } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  /** Seconds per loop at rest. */
  duration?: number;
  direction?: "left" | "right";
  /** How many copies make up one half of the loop (enough to overflow the viewport). */
  repeat?: number;
  className?: string;
  pauseOnHover?: boolean;
};

/** Infinite ticker that speeds up with scroll velocity. */
export function Marquee({
  children,
  duration = 30,
  direction = "left",
  repeat = 2,
  className = "",
  pauseOnHover = false,
}: MarqueeProps) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 60, stiffness: 300 });

  useMotionValueEvent(velocity, "change", (latest) => {
    if (reduced) return;
    const animation = track.current?.getAnimations()[0];
    if (animation) animation.playbackRate = 1 + Math.min(Math.abs(latest) / 350, 5);
  });

  const copies = (offset: number) =>
    Array.from({ length: repeat }, (_, i) => {
      const duplicate = offset + i > 0;
      return (
        <div key={i} className="flex shrink-0 items-center" aria-hidden={duplicate || undefined} inert={duplicate || undefined}>
          {children}
        </div>
      );
    });

  return (
    <div className={`overflow-hidden ${pauseOnHover ? "marquee-pause" : ""} ${className}`}>
      <div
        ref={track}
        className="marquee"
        data-direction={direction}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{copies(0)}</div>
        <div className="flex shrink-0 items-center">{copies(repeat)}</div>
      </div>
    </div>
  );
}
