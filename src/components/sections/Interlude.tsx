"use client";

import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { useMediaQuery } from "@/lib/useMediaQuery";

/** A small arch of video that grows to fill the screen as you scroll, parting the words around it. */
export function Interlude() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const insetY = useTransform(scrollYProgress, [0, 0.55], [desktop ? 20 : 24, 0]);
  const insetX = useTransform(scrollYProgress, [0, 0.55], [desktop ? 37 : 22, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.5, 0.55], [480, 60, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
  const videoScale = useTransform(scrollYProgress, [0, 0.6], [1.35, 1]);

  const leftX = useTransform(scrollYProgress, [0, 0.45], ["0vw", "-40vw"]);
  const rightX = useTransform(scrollYProgress, [0, 0.45], ["0vw", "40vw"]);
  // Opacity runs as a native scroll-driven animation, which needs explicit 0 and 1 keyframes to hold its end values.
  const sidesOpacity = useTransform(scrollYProgress, [0, 0.15, 0.42, 1], [1, 1, 0, 0]);

  const quoteOpacity = useTransform(scrollYProgress, [0, 0.55, 0.72, 1], [0, 0, 1, 1]);
  const quoteY = useTransform(scrollYProgress, [0.55, 0.8], [60, 0]);

  const quote = (
    <blockquote className="display max-w-[16ch] text-center text-[clamp(2.6rem,6.4vw,7rem)] text-white">
      Discover something new <em className="text-tangerine">without</em> needing to know everything.
    </blockquote>
  );

  if (reduced) {
    return (
      <section aria-label="Discover something new" className="relative grid h-svh place-items-center overflow-hidden bg-teal px-[var(--gutter)]">
        <LazyVideo src="/videos/golden-pour.mp4" poster="/videos/golden-pour.jpg" className="absolute inset-0 size-full object-cover mix-blend-screen" />
        <div className="relative">{quote}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="Discover something new" className="relative h-[280vh] bg-white">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0 overflow-hidden bg-teal" style={{ clipPath }}>
          <motion.div className="absolute inset-0 bg-teal" style={{ scale: videoScale }}>
            <LazyVideo
              src="/videos/golden-pour.mp4"
              poster="/videos/golden-pour.jpg"
              className="size-full object-cover mix-blend-screen"
            />
          </motion.div>
        </motion.div>

        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-between px-[var(--gutter)] text-teal">
          <motion.p className="display max-w-[46%] text-[clamp(2rem,8.5vw,3.4rem)] md:max-w-none md:text-[clamp(3.2rem,10vw,11rem)]" style={{ x: leftX, opacity: sidesOpacity }}>
            Uncork
          </motion.p>
          <motion.p className="display max-w-[46%] text-right text-[clamp(2rem,8.5vw,3.4rem)] md:max-w-none md:text-[clamp(3.2rem,10vw,11rem)]" style={{ x: rightX, opacity: sidesOpacity }}>
            <em>unwind</em>
          </motion.p>
        </div>

        <motion.div
          className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_55%_45%_at_center,rgb(7_72_75/0.72),transparent)] px-[var(--gutter)]"
          style={{ opacity: quoteOpacity, y: quoteY }}
        >
          <div className="flex flex-col items-center gap-8">
            <span className="eyebrow text-white/70">Safi, in a sentence</span>
            {quote}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
