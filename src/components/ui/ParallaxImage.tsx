"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";

type ParallaxImageProps = {
  src: string;
  alt: string;
  /** Must include a position (`relative` or `absolute`) for the image layer to anchor to. */
  className?: string;
  imgClassName?: string;
  sizes?: string;
  /** Travel in % of the frame height, each direction. */
  strength?: number;
  priority?: boolean;
  style?: CSSProperties;
  reveal?: "clip" | "clip-x" | "fade";
};

export function ParallaxImage({
  src,
  alt,
  className = "relative",
  imgClassName = "",
  sizes = "100vw",
  strength = 9,
  priority = false,
  style,
  reveal,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`} style={style} data-reveal={reveal}>
      <motion.div
        className="absolute inset-x-0"
        style={{ top: `-${strength}%`, bottom: `-${strength}%`, ...(reduced ? {} : { y }) }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      </motion.div>
    </div>
  );
}
