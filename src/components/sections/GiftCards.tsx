"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { Logo } from "@/components/brand/Logo";
import { ArrowUpRight } from "@/components/ui/Icons";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

export function GiftCards() {
  return (
    <section id="gift-cards" aria-labelledby="gift-title" className="relative scroll-mt-28 overflow-hidden bg-white text-teal">
      <div className="wrap grid items-center gap-20 py-24 sm:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <TiltCard />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="eyebrow text-burnt" data-reveal>
            (05) Gift cards
          </p>
          <SplitText
            as="h2"
            id="gift-title"
            className="display mt-6 text-[clamp(3rem,6.4vw,6.8rem)]"
            text={"Give the gift\nof a *good night*."}
          />
          <p className="mt-8 max-w-md text-lg leading-relaxed text-teal/75" data-reveal>
            A glass, a bottle, a whole evening of snacks. Safi gift cards are sold online through Toast, so you can send one
            in a few taps.
          </p>
          <div className="mt-10" data-reveal>
            <a href={site.links.giftCards} target="_blank" rel="noreferrer" className="btn btn-tangerine">
              <span className="roll">
                <span>Buy a gift card</span>
                <span aria-hidden>Buy a gift card</span>
              </span>
              <ArrowUpRight className="btn-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TiltCard() {
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-16, 16]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [12, -12]), spring);
  const glareX = useTransform(px, [0, 1], [0, 100]);
  const glareY = useTransform(py, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.35), transparent 55%)`;

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[36rem] [perspective:1400px]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="Tilt me"
      data-reveal
    >
      <div aria-hidden className="absolute inset-0 translate-x-[7%] translate-y-[9%] rotate-[8deg] rounded-[1.4rem] bg-tangerine" />
      <motion.div
        className="relative aspect-[1.586] overflow-hidden rounded-[1.4rem] bg-teal p-[7%] text-white shadow-[0_50px_90px_-40px_rgb(7_72_75/0.8)] [transform-style:preserve-3d]"
        style={{ rotateX, rotateY }}
        role="img"
        aria-label="A Safi gift card"
      >
        <svg aria-hidden className="absolute -right-[18%] -top-[40%] h-[150%] text-tangerine" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="74" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        </svg>
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <Logo decorative className="h-auto w-[46%]" />
            <span className="eyebrow text-white/70">Gift card</span>
          </div>
          <div className="flex items-end justify-between gap-4">
            <p className="script text-[clamp(2rem,4.4vw,3.4rem)] leading-none text-tangerine">for a good night out</p>
            <p className="font-mono text-[0.7rem] tracking-[0.2em] text-white/60">N°&nbsp;1401</p>
          </div>
        </div>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />
      </motion.div>
    </div>
  );
}
