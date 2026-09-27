"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { Logo } from "@/components/brand/Logo";
import { ArrowDown } from "@/components/ui/Icons";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { site } from "@/lib/site";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.7]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0vh", "-16vh"]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  // Opacity runs as a native scroll-driven animation, which needs an explicit 1 keyframe to stay hidden.
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0, 0]);

  return (
    <div ref={ref} id="top" className="relative h-[calc(140vh+100svh)] bg-teal lg:h-[200svh]">
      <section aria-label="Welcome to Safi" className="sticky top-0 h-[140vh] overflow-hidden text-white lg:h-svh">
        {/* The sticky frame is taller than the screen so Safari skips it. Everything visible lives in this screen-height layer. */}
        <div className="absolute inset-x-0 top-0 h-svh lg:h-full">
        <motion.div className="absolute inset-0" style={reduced ? undefined : { scale: videoScale }}>
          <LazyVideo
            priority
            src="/videos/hero-pour.mp4"
            poster="/videos/hero-pour.jpg"
            className="size-full object-cover"
          />
        </motion.div>
        <div aria-hidden className="hero-shade absolute inset-0" />
        <motion.div aria-hidden className="absolute inset-0 bg-teal" style={{ opacity: shade }} />

        <motion.div
          className="relative z-10 flex h-full flex-col items-center justify-center px-[var(--gutter)] pt-10 text-center"
          style={reduced ? undefined : { y: contentY, scale: contentScale, opacity: contentOpacity }}
        >
          <p className="intro-fade eyebrow mb-8 text-white/80 sm:mb-10" style={delay(500)}>
            Over-the-Rhine <span className="mx-2 text-tangerine">✦</span> Cincinnati, Ohio
          </p>
          <h1 className="w-[min(86vw,60rem)]">
            <span className="sr-only">Safi Wine Bar, OTR&apos;s neighborhood wine bar</span>
            <Logo
              decorative
              className="logo-rise h-auto w-full drop-shadow-[0_10px_40px_rgb(7_72_75/0.35)]"
              style={{ "--logo-delay": "650ms" } as CSSProperties}
            />
          </h1>
          <div className="intro-fade mt-10 flex flex-wrap justify-center gap-3 sm:mt-14" style={delay(1350)}>
            <a href="#menu" className="btn btn-tangerine">
              <span className="roll">
                <span>See the menu</span>
                <span aria-hidden>See the menu</span>
              </span>
            </a>
            <a href="#visit" className="btn btn-ghost-light">
              <span className="roll">
                <span>Plan your visit</span>
                <span aria-hidden>Plan your visit</span>
              </span>
            </a>
          </div>
        </motion.div>

        <div
          className="intro-fade wrap absolute inset-x-0 bottom-0 z-10 flex items-end justify-center gap-4 pb-6 sm:justify-between sm:pb-8"
          style={delay(1600)}
        >
          <a href={site.links.directions} target="_blank" rel="noreferrer" className="eyebrow link-u hidden text-white/85 sm:block">
            {site.address.street}
          </a>
          <a href="#about" className="eyebrow flex items-center gap-2 text-white/85" aria-label="Scroll to about">
            <span className="hidden sm:inline">Scroll</span>
            <span className="flex size-9 animate-[bob_2.4s_var(--ease-in-out-quart)_infinite] items-center justify-center rounded-full border border-white/35">
              <ArrowDown size={12} />
            </span>
          </a>
          <span className="hidden min-w-0 sm:flex">
            <OpenStatus className="border-white/25 text-white/90" />
          </span>
        </div>

        <div aria-hidden className="hero-curtain absolute inset-0 z-30 bg-teal" />
        </div>
      </section>
    </div>
  );
}
