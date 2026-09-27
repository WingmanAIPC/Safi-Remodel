import Image from "next/image";
import type { CSSProperties } from "react";
import { Counter } from "@/components/ui/Counter";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { ScrollText } from "@/components/ui/ScrollText";
import { SplitText } from "@/components/ui/SplitText";
import { wineStats } from "@/lib/menu";

const ABOUT =
  "Safi is OTR\u2019s neighborhood wine bar, a place for good wine, simple food, and easy nights out. Our list is always evolving, with wines from around the world, alongside cocktails and snacks meant for sharing. Whether you\u2019re stopping in for a quick glass, meeting friends, or staying a little longer than planned, Safi is designed to feel relaxed, welcoming, and fun. A place where you can discover something new without feeling like you need to know everything!";

const stats = [
  { value: wineStats.bottles, label: "Bottles on the list" },
  { value: wineStats.countries, label: "Countries poured" },
  { value: wineStats.styles, label: "Styles, bubbles to reds" },
  { value: 20, prefix: "$", label: "Off any bottle to go" },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="sheet relative z-10 -mt-[100svh] scroll-mt-28 bg-white text-teal"
    >
      <div className="wrap pt-24 pb-28 sm:pt-32 lg:pb-40">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="eyebrow text-burnt lg:col-span-3 lg:pt-6" data-reveal>
            (01) About us
          </p>
          <SplitText
            as="h2"
            id="about-title"
            className="display text-[clamp(3rem,7.4vw,8.5rem)] lg:col-span-9"
            text={"Good wine,\n*simple food* &\neasy nights out."}
          />
        </div>

        <div className="mt-16 grid items-start gap-14 sm:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-5">
            <ParallaxImage
              src="/images/interior-night.webp"
              alt="Guests at the bar and window tables inside Safi on a busy night"
              className="arch relative aspect-[4/5] w-full"
              imgClassName="object-[35%_center]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              reveal="clip"
            />
            <figure
              className="absolute -bottom-10 -right-2 w-[44%] rotate-[5deg] bg-white p-2.5 pb-10 shadow-[0_30px_60px_-25px_rgb(7_72_75/0.55)] sm:-right-8"
              data-reveal
              style={{ "--delay": "300ms" } as CSSProperties}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/ig-glass-bar.webp"
                  alt="A glass of white wine held up at the bar"
                  fill
                  sizes="(min-width: 1024px) 18vw, 44vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="script absolute bottom-0 left-0 right-0 text-center text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.4] text-burnt">
                stay a little longer
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <ScrollText
              text={ABOUT}
              className="display text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.18] tracking-[-0.015em]"
            />
            <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal>
              <a href="#menu" className="btn btn-tangerine">
                <span className="roll">
                  <span>Browse the menus</span>
                  <span aria-hidden>Browse the menus</span>
                </span>
              </a>
              <a href="#safitone" className="btn btn-ghost">
                <span className="roll">
                  <span>Find your color</span>
                  <span aria-hidden>Find your color</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <dl className="mt-28 grid grid-cols-2 border-t border-teal/15 sm:mt-36 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col border-b border-teal/15 py-8 pr-4 even:pl-4 sm:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
              data-reveal
              style={{ "--delay": `${i * 90}ms` } as CSSProperties}
            >
              <dt className="eyebrow order-2 mt-3 text-teal/70">{stat.label}</dt>
              <dd className="display order-1 text-[clamp(3.5rem,7vw,6.5rem)] leading-none">
                <Counter to={stat.value} prefix={stat.prefix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
