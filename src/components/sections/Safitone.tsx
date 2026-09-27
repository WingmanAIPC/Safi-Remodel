"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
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
  const pinned = desktop && !reduced;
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
              : "no-scrollbar mt-12 flex w-full min-w-0 snap-x snap-mandatory scroll-px-[var(--gutter)] items-stretch gap-4 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pt-2 pb-8"
          }
        >
          {pinned && (
            <div className="flex w-[min(86vw,34rem)] shrink-0 flex-col justify-center pr-6 lg:w-[38vw] lg:pr-16">
              <Intro />
            </div>
          )}

          {wineStyles.map((style, i) => (
            <Chip key={style.id} style={style} index={i} interactive={desktop && !reduced} />
          ))}

          <Outro />
        </motion.div>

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
        {wineStats.styles} styles, {wineStats.bottles} bottles, {wineStats.countries} countries. Tap or hover a bunch to
        find its shade, then jump straight to that corner of the bottle list.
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
      <p className="eyebrow mt-8 flex items-center gap-3 text-white/60 lg:hidden">
        Swipe <ArrowRight />
      </p>
    </>
  );
}

function Outro() {
  return (
    <div className="flex w-[min(80vw,30rem)] shrink-0 snap-start flex-col justify-center gap-8 lg:w-[34vw] lg:pl-10">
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

function Chip({ style, index, interactive }: { style: StyleInfo; index: number; interactive: boolean }) {
  const count = winesByStyle(style.id).length;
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

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    cx.set(((event.clientX - rect.left) / rect.width) * 100);
    cy.set(((event.clientY - rect.top) / rect.height) * 100);
  };
  const [lit, setLit] = useState(false);
  const showColor = !interactive && lit;

  const onLeave = () => {
    cx.set(50);
    cy.set(46);
  };

  const media = (
    <>
      <Image
        src={style.image}
        alt={showColor ? `A bunch of ${style.grape} grapes in color` : `A bunch of ${style.grape} grapes`}
        fill
        sizes="(min-width: 1024px) 27vw, 82vw"
        className={`object-cover contrast-[1.08] transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:scale-[1.03] ${showColor ? "" : "grayscale-[1]"}`}
      />
      {!showColor && (
        <motion.div className="absolute inset-0" style={{ clipPath: clip }} aria-hidden>
          <Image
            src={style.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 27vw, 82vw"
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:scale-[1.03]"
          />
        </motion.div>
      )}
      {!showColor && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute border border-teal/60"
          style={{ top: frameTop, left: frameLeft, width: `${size}%`, height: `${size}%` }}
        >
          <span className="absolute bottom-0 left-0 bg-white px-1.5 py-1 font-mono text-[0.55rem] tracking-[0.12em] whitespace-nowrap text-teal uppercase">
            {CODES[style.id]} · {style.grape}
          </span>
        </motion.div>
      )}
      {showColor && (
        <span className="absolute bottom-3 left-3 bg-white px-1.5 py-1 font-mono text-[0.55rem] tracking-[0.12em] whitespace-nowrap text-teal uppercase">
          {CODES[style.id]} · {style.grape}
        </span>
      )}
    </>
  );

  return (
    <article
      className="group relative flex w-[min(82vw,24rem)] shrink-0 snap-start flex-col rounded-[6px] bg-white text-teal shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] lg:w-[min(27vw,26rem)]"
      data-reveal
      style={{ "--delay": `${index * 80}ms` } as CSSProperties}
      aria-label={`${style.label}: ${style.grape}`}
    >
      {interactive ? (
        <div
          className="relative aspect-square overflow-hidden rounded-t-[6px]"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          data-cursor="Find the color"
        >
          {media}
        </div>
      ) : (
        <button
          type="button"
          className="relative block aspect-square w-full overflow-hidden rounded-t-[6px] text-left"
          aria-pressed={lit}
          aria-label={lit ? `Hide the ${style.grape} shade` : `Show the ${style.grape} shade`}
          onClick={() => setLit((value) => !value)}
        >
          {media}
          <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-teal px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-white uppercase lg:hidden">
            {lit ? "In color" : "Tap"}
          </span>
        </button>
      )}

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
