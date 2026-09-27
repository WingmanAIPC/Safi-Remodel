"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { useMediaQuery } from "@/lib/useMediaQuery";

const QUOTE: { text: string; em?: boolean }[] = [
  { text: "Discover" },
  { text: "something" },
  { text: "new" },
  { text: "without", em: true },
  { text: "needing" },
  { text: "to" },
  { text: "know" },
  { text: "everything." },
];

/** A framed pour that opens to full bleed while the sentence inside it lights up word by word. */
export function Interlude() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const insetY = useTransform(scrollYProgress, [0, 0.5], [desktop ? 9 : 12, 0]);
  const insetX = useTransform(scrollYProgress, [0, 0.5], [desktop ? 6 : 4, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.5], [desktop ? 36 : 24, 0]);
  const clipPath = useMotionTemplate`inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;
  const videoScale = useTransform(scrollYProgress, [0, 0.6], [1.18, 1]);
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.12, 0.3, 1], [0.35, 0.35, 1, 1]);

  const words = (progress?: MotionValue<number>) => (
    <blockquote className="display max-w-[15ch] text-center text-[clamp(2.1rem,7.6vw,6.5rem)] text-white">
      {QUOTE.map((word, i) => (
        <span key={i}>
          {progress ? <Word progress={progress} index={i} {...word} /> : word.em ? <em className="text-tangerine">{word.text}</em> : word.text}
          {i < QUOTE.length - 1 && " "}
        </span>
      ))}
    </blockquote>
  );

  if (reduced) {
    return (
      <section aria-label="Discover something new" className="relative grid h-svh place-items-center overflow-hidden bg-teal px-[var(--gutter)]">
        <LazyVideo src="/videos/golden-pour.mp4" poster="/videos/golden-pour.jpg" className="absolute inset-0 size-full object-cover mix-blend-screen" />
        <div className="relative flex flex-col items-center gap-8">
          <span className="eyebrow text-white/70">Safi, in a sentence</span>
          {words()}
        </div>
      </section>
    );
  }

  return (
    // The sticky box is taller than the screen so Safari leaves the status bar translucent.
    // That extra height hangs above the video, over the previous section, so it never shows up as a blank gap underneath.
    <section
      ref={ref}
      aria-label="Discover something new"
      className="relative -mt-[calc(140vh-100svh)] h-[calc(140vh+100svh)] lg:mt-0 lg:h-[200vh]"
    >
      <div className="pointer-events-none sticky top-[calc(100svh-140vh)] h-[140vh] lg:pointer-events-auto lg:top-0 lg:h-screen">
        <div className="pointer-events-auto absolute inset-x-0 bottom-0 h-svh lg:inset-0 lg:h-full">
        <motion.div className="absolute inset-0 overflow-hidden bg-teal" style={{ clipPath }}>
          <motion.div className="absolute inset-0 bg-teal" style={{ scale: videoScale }}>
            <LazyVideo
              src="/videos/golden-pour.mp4"
              poster="/videos/golden-pour.jpg"
              className="size-full object-cover mix-blend-screen"
            />
          </motion.div>
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_60%_50%_at_center,rgb(7_72_75/0.7),transparent)] px-[var(--gutter)]">
            <div className="flex flex-col items-center gap-8">
              <motion.span className="eyebrow text-white/80" style={{ opacity: eyebrowOpacity }}>
                Safi, in a sentence
              </motion.span>
              {words(scrollYProgress)}
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}

function Word({ progress, index, text, em }: { progress: MotionValue<number>; index: number; text: string; em?: boolean }) {
  const step = 0.6 / QUOTE.length;
  const start = 0.12 + index * step;
  // Opacity runs as a native scroll-driven animation, which needs explicit 0 and 1 keyframes to hold its end values.
  const opacity = useTransform(progress, [0, start, start + step * 1.6, 1], [0.2, 0.2, 1, 1]);
  const Tag = em ? motion.em : motion.span;
  return (
    <Tag className={em ? "text-tangerine" : undefined} style={{ opacity }}>
      {text}
    </Tag>
  );
}
