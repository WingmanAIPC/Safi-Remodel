import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Marquee } from "@/components/ui/Marquee";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

const POSTS = [
  { src: "/images/ig-fries-martini.webp", alt: "Crinkle fries, harissa carrots, and a martini", tilt: -3 },
  { src: "/images/ig-sunday-sets.webp", alt: "Poster for Sunday Sets at Safi with DJ Nymph", tilt: 2 },
  { src: "/images/ig-bottles-ledge.webp", alt: "Three bottles lined up on a sunny window ledge", tilt: -1.5 },
  { src: "/images/ig-touraine.webp", alt: "A bottle of Touraine beside a glass of white wine", tilt: 3 },
  { src: "/images/ig-girl-dinner.webp", alt: "Girl dinner at Safi: carrot salad, fries, and a martini or sparkling wine", tilt: -2.5 },
  { src: "/images/ig-blade-sign.webp", alt: "Safi's hanging sign on Republic Street", tilt: 1.5 },
  { src: "/images/ig-bottle-box.webp", alt: "Bottles packed in a box to take home", tilt: -2 },
  { src: "/images/bottles-sunlight.webp", alt: "Three natural wines catching the afternoon sun", tilt: 2.5 },
];

export function Instagram() {
  return (
    <section aria-labelledby="ig-title" className="relative overflow-hidden bg-tangerine py-24 text-teal sm:py-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="eyebrow text-white" data-reveal>
            (08) Instagram
          </p>
          <SplitText
            as="h2"
            id="ig-title"
            className="display mt-6 text-[clamp(3rem,7vw,7rem)]"
            emClassName="text-white"
            text={"Follow along\n*@safiwinebar*"}
          />
        </div>
        <a
          href={site.links.instagram}
          target="_blank"
          rel="noreferrer"
          className="btn"
          style={{ "--btn-bg-hover": "var(--color-white)", "--btn-fg-hover": "var(--color-teal)" } as CSSProperties}
          data-reveal
        >
          <span className="roll">
            <span>Follow us</span>
            <span aria-hidden>Follow us</span>
          </span>
          <ArrowUpRight className="btn-arrow" />
        </a>
      </div>

      <div className="mt-16 sm:mt-20">
        <Marquee duration={140} repeat={2} pauseOnHover>
          {POSTS.map((post) => (
            <a
              key={post.src}
              href={site.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="group mx-3 block w-[14rem] shrink-0 py-6 sm:mx-4 sm:w-[18rem]"
              aria-label={`${post.alt} (opens Instagram)`}
              data-cursor="View"
            >
              <span
                className="block bg-white p-2.5 pb-9 shadow-[0_30px_50px_-30px_rgb(7_72_75/0.7)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-3 group-hover:rotate-0"
                style={{ rotate: `${post.tilt}deg` }}
              >
                <span className="relative block aspect-[4/5] overflow-hidden">
                  <Image
                    src={post.src}
                    alt={post.alt}
                    fill
                    sizes="(min-width: 640px) 18rem, 14rem"
                    className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                </span>
              </span>
            </a>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
