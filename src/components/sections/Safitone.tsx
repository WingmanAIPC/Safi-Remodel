"use client";

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { SplitText } from "@/components/ui/SplitText";
import { showMenu } from "@/lib/events";
import { wineStats, wineStyles, winesByStyle, type StyleInfo } from "@/lib/menu";
import { useMediaQuery } from "@/lib/useMediaQuery";

const CODES: Record<string, string> = {
  sparkling: "11-0617",
  white: "12-0435",
  orange: "15-1147",
  rose: "14-1911",
  red: "19-1934",
};

/** Points (in % of the photo) the color window wanders through on touch screens. */
const DRIFT: [number, number][] = [
  [50, 46],
  [34, 32],
  [64, 28],
  [70, 58],
  [44, 68],
  [30, 50],
];

type ChipMode = "hover" | "drift" | "static";

const PLURAL: Record<string, string> = {
  sparkling: "bubbles",
  white: "whites",
  orange: "orange wines",
  rose: "rosés",
  red: "reds",
};

export function Safitone() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const hover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const pinned = desktop && !reduced;
  const chipMode: ChipMode = reduced ? "static" : hover ? "hover" : "drift";
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!pinned || !el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const { scrollXProgress } = useScroll({ container: track, axis: "x" });

  return (
    <section
      ref={section}
      id="safitone"
      aria-labelledby="safitone-title"
      className="relative bg-teal text-white"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "max-w-full overflow-x-clip py-24 sm:py-32"}>
        {!pinned && (
          <div className="wrap">
            <Intro />
          </div>
        )}
        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          data-lenis-prevent={pinned ? undefined : true}
          className={
            pinned
              ? "flex w-max items-center gap-8 px-[var(--gutter)]"
              : "no-scrollbar mt-12 flex w-full min-w-0 snap-x snap-mandatory scroll-px-[var(--gutter)] items-stretch gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-[var(--gutter)] pt-2 pb-6 [touch-action:pan-x_pan-y]"
          }
        >
          {pinned && (
            <div className="flex w-[min(86vw,34rem)] shrink-0 flex-col justify-center pr-6 lg:w-[38vw] lg:pr-16">
              <Intro />
            </div>
          )}

          {wineStyles.map((style, i) => (
            <Chip key={style.id} style={style} index={i} mode={chipMode} />
          ))}

          <Outro />
        </motion.div>

        {!pinned && (
          <div className="wrap flex items-center gap-4" aria-hidden>
            <span className="eyebrow text-white/60">Swipe</span>
            <div className="relative h-px flex-1 bg-white/20">
              <motion.div className="absolute inset-0 origin-left bg-tangerine" style={{ scaleX: scrollXProgress }} />
            </div>
            <span className="eyebrow text-white/60">{wineStyles.length} shades</span>
          </div>
        )}

        {pinned && (
          <div className="wrap mt-10 flex items-center gap-6">
            <span className="eyebrow text-white/60">Bubbles</span>
            <div className="relative h-px flex-1 bg-white/20">
              <motion.div
                className="absolute inset-0 origin-left bg-tangerine"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
            <span className="eyebrow text-white/60">Reds</span>
          </div>
        )}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <>
      <p className="eyebrow text-tangerine" data-reveal>
        (02) The Safitone collection
      </p>
      <SplitText
        as="h2"
        id="safitone-title"
        className="display mt-6 max-w-full text-[clamp(2.45rem,11vw,4.25rem)] lg:text-[clamp(3rem,6.4vw,7rem)]"
        text={"Every glass\nhas a *color*."}
      />
      <p className="mt-8 max-w-md text-lg leading-relaxed text-white/80" data-reveal>
        {wineStats.styles} styles, {wineStats.bottles} bottles, {wineStats.countries} countries. Every bunch hides its
        true shade. Find it, then jump straight to that corner of the bottle list.
      </p>
      <button
        type="button"
        className="btn btn-white mt-8 self-start lg:hidden"
        onClick={() => showMenu({ tab: "bottles", style: "all" })}
      >
        <span className="roll">
          <span>Open the bottle list</span>
          <span aria-hidden>Open the bottle list</span>
        </span>
        <ArrowRight className="btn-arrow" />
      </button>
      <p className="eyebrow mt-10 hidden items-center gap-3 text-white/60 lg:flex" data-reveal>
        Keep scrolling <ArrowRight />
      </p>
    </>
  );
}

function Outro() {
  return (
    <div className="flex w-[min(80vw,30rem)] shrink-0 snap-end snap-always flex-col justify-center gap-8 pl-8 lg:w-[34vw] lg:pl-10">
      <p className="script text-[clamp(4rem,8vw,7.5rem)] leading-[0.8] text-tangerine">salud!</p>
      <p className="display text-[clamp(2rem,3.4vw,3.4rem)]">
        {wineStats.bottles} bottles.
        <br />
        <em>One neighborhood.</em>
      </p>
      <button
        type="button"
        className="btn btn-white self-start"
        onClick={() => showMenu({ tab: "bottles", style: "all" })}
      >
        <span className="roll">
          <span>Open the bottle list</span>
          <span aria-hidden>Open the bottle list</span>
        </span>
        <ArrowRight className="btn-arrow" />
      </button>
    </div>
  );
}

function Chip({ style, index, mode }: { style: StyleInfo; index: number; mode: ChipMode }) {
  const count = winesByStyle(style.id).length;
  const photo = useRef<HTMLDivElement>(null);
  const inView = useInView(photo, { amount: 0.6 });
  const [holding, setHolding] = useState(false);
  const drift = useRef<AnimationPlaybackControls[]>([]);
  const stopDrift = useRef(() => {});
  const holdTimer = useRef(0);
  const size = 44;
  const half = size / 2;

  const cx = useMotionValue(50);
  const cy = useMotionValue(46);
  const sx = useSpring(cx, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(cy, { stiffness: 260, damping: 28, mass: 0.6 });
  const clamp = (v: number) => Math.min(100 - half, Math.max(half, v));

  const top = useTransform(sy, (v) => clamp(v) - half);
  const left = useTransform(sx, (v) => clamp(v) - half);
  const bottom = useTransform(top, (v) => 100 - v - size);
  const right = useTransform(left, (v) => 100 - v - size);
  const clip = useMotionTemplate`inset(${top}% ${right}% ${bottom}% ${left}%)`;
  const frameTop = useMotionTemplate`${top}%`;
  const frameLeft = useMotionTemplate`${left}%`;

  // Touch screens have no hover, so the window wanders the bunch on its own while the card is on screen.
  useEffect(() => {
    if (mode !== "drift" || !inView || holding) return;
    let alive = true;
    let step = index % DRIFT.length;
    const next = () => {
      if (!alive) return;
      step = (step + 1) % DRIFT.length;
      const [x, y] = DRIFT[step];
      const options = { duration: 2.4, ease: "easeInOut" } as const;
      drift.current = [animate(cx, x, options), animate(cy, y, options)];
      drift.current[0].finished.then(next);
    };
    next();
    stopDrift.current = () => {
      alive = false;
      drift.current.forEach((controls) => controls.stop());
    };
    return () => stopDrift.current();
  }, [mode, inView, holding, index, cx, cy]);

  useEffect(() => () => window.clearTimeout(holdTimer.current), []);

  const moveTo = (event: PointerEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    cx.set(((event.clientX - rect.left) / rect.width) * 100);
    cy.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const onTap = (event: MouseEvent<HTMLDivElement>) => {
    if (mode === "hover") return;
    stopDrift.current();
    moveTo(event);
    setHolding(true);
    window.clearTimeout(holdTimer.current);
    holdTimer.current = window.setTimeout(() => setHolding(false), 2600);
  };

  const onLeave = () => {
    cx.set(50);
    cy.set(46);
  };

  return (
    <article
      className="group relative flex w-[min(82vw,24rem)] shrink-0 snap-start snap-always flex-col rounded-[6px] bg-white text-teal shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] lg:w-[min(27vw,26rem)]"
      data-reveal
      style={{ "--delay": `${index * 80}ms` } as CSSProperties}
      aria-label={`${style.label}: ${style.grape}`}
    >
      <div
        ref={photo}
        className="relative aspect-square overflow-hidden rounded-t-[6px]"
        onPointerMove={mode === "hover" ? moveTo : undefined}
        onPointerLeave={mode === "hover" ? onLeave : undefined}
        onClick={onTap}
        data-cursor={mode === "hover" ? "Find the color" : undefined}
      >
        <Image
          src={style.image}
          alt={`A bunch of ${style.grape} grapes`}
          fill
          sizes="(min-width: 1024px) 27vw, 82vw"
          className="object-cover contrast-[1.08] grayscale-[1] transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
        <motion.div className="absolute inset-0" style={{ clipPath: clip }} aria-hidden>
          <Image
            src={style.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 27vw, 82vw"
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:scale-[1.03]"
          />
        </motion.div>
        <motion.div
          aria-hidden
          className="pointer-events-none absolute border border-teal/60"
          style={{ top: frameTop, left: frameLeft, width: `${size}%`, height: `${size}%` }}
        >
          <span className="absolute bottom-0 left-0 bg-white px-1.5 py-1 font-mono text-[0.55rem] tracking-[0.12em] whitespace-nowrap text-teal uppercase">
            {CODES[style.id]} · {style.grape}
          </span>
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col border-t border-teal/10 p-5 sm:p-6">
        <div className="flex items-baseline justify-between">
          <p className="text-[1.35rem] leading-none font-extrabold tracking-[-0.03em]">
            SAFITONE<sup className="text-[0.5em]">®</sup>
          </p>
          <span className="font-mono text-xs text-teal/60">0{index + 1}</span>
        </div>
        <p className="mt-1 font-mono text-xs tracking-[0.08em] text-teal/70">{CODES[style.id]} TCX</p>
        <h3 className="display mt-6 text-[2.4rem] leading-none">
          <em>{style.grape}</em>
        </h3>
        <p className="eyebrow mt-2 text-burnt">
          {style.label} · {count} bottles
        </p>
        <p className="mt-4 mb-6 text-[0.95rem] leading-relaxed text-teal/75">{style.note}</p>
        <button
          type="button"
          onClick={() => showMenu({ tab: "bottles", style: style.id })}
          className="eyebrow mt-auto flex min-h-11 items-center justify-between gap-3 border-t border-teal/15 pt-4 text-left transition-colors hover:text-tangerine"
        >
          See the {PLURAL[style.id]}
          <ArrowRight />
        </button>
      </div>
    </article>
  );
}
