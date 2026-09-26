"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type LazyVideoProps = {
  src: string;
  poster: string;
  className?: string;
  style?: CSSProperties;
  /** Load and autoplay immediately (above-the-fold hero). */
  priority?: boolean;
  label?: string;
};

/** Muted, looping background video that only downloads near the viewport and pauses off-screen. */
export function LazyVideo({ src, poster, className, style, priority = false, label }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [inView, setInView] = useState(priority);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setShouldLoad(true);
      },
      { rootMargin: "35% 0px 35% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldLoad) return;
    el.muted = true;
    if (inView && !reduced) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView, shouldLoad, reduced]);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      poster={poster}
      src={shouldLoad ? src : undefined}
      muted
      loop
      playsInline
      autoPlay={priority && !reduced}
      preload={priority ? "auto" : "none"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      disablePictureInPicture
      disableRemotePlayback
    />
  );
}
