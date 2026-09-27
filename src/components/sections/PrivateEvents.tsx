import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "@/components/ui/Icons";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { SplitText } from "@/components/ui/SplitText";
import { eventTypes, site } from "@/lib/site";
import { DrawerButton } from "./Drawers";

const occasions = eventTypes.filter((type) => type !== "Other");

export function PrivateEvents() {
  return (
    <section id="events" aria-labelledby="events-title" className="relative scroll-mt-28 overflow-hidden bg-teal text-white">
      <div className="wrap py-24 sm:py-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:pr-8">
            <p className="eyebrow text-tangerine" data-reveal>
              (04) Private events
            </p>
            <SplitText
              as="h2"
              id="events-title"
              className="display mt-6 text-[clamp(3rem,7vw,7.5rem)]"
              text={"Let us host\nyour *next party*."}
            />
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-white/80" data-reveal>
              Let us host your private event! Book in advance to ensure that we have enough space saved for you and your
              lovely guests.
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <DrawerButton id="event-inquiry" className="btn btn-tangerine">
                <span className="roll">
                  <span>Inquire now</span>
                  <span aria-hidden>Inquire now</span>
                </span>
              </DrawerButton>
              <a href={site.links.eventKit} target="_blank" rel="noreferrer" className="btn btn-ghost-light">
                <span className="roll">
                  <span>View event kit</span>
                  <span aria-hidden>View event kit</span>
                </span>
                <ArrowUpRight className="btn-arrow" />
              </a>
            </div>

            <div className="mt-16 border-t border-white/15 pt-8" data-reveal>
              <p className="eyebrow text-white/60">We&apos;ve got room for</p>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
                {occasions.map((occasion, i) => (
                  <li key={occasion} className="display text-[clamp(1.35rem,2vw,1.9rem)] leading-snug">
                    <span className="cursor-default transition-colors duration-500 hover:text-tangerine hover:italic">{occasion}</span>
                    {i < occasions.length - 1 && <span className="ml-3 text-tangerine">/</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[40rem] overflow-hidden rounded-[1.5rem]" data-reveal="clip">
              <div className="absolute inset-0">
                <LazyVideo src="/videos/events-toast.mp4" poster="/videos/events-toast.jpg" className="size-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal/50 via-transparent to-transparent" />
                <p className="script absolute right-7 bottom-6 text-right text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-white">
                  candles lit, glasses up
                </p>
              </div>
            </div>
            <ParallaxImage
              src="/images/ig-interior-lounge.webp"
              alt="Safi's lounge seating by the windows, set for a private gathering"
              className="absolute -top-10 -left-4 hidden aspect-[4/5] w-[34%] rounded-[1rem] shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] sm:block lg:-left-10"
              sizes="(min-width: 1024px) 16vw, 30vw"
              strength={6}
            />
            <figure
              className="absolute -bottom-12 left-0 w-[40%] -rotate-[7deg] bg-white p-2.5 pb-10 text-teal shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] sm:left-6 lg:-left-6"
              data-reveal
              style={{ "--delay": "250ms" } as CSSProperties}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/images/olive-proposal.webp"
                  alt="An olive presented in a teal ring box"
                  fill
                  sizes="(min-width: 1024px) 16vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="script absolute inset-x-0 bottom-0 text-center text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.35] text-burnt">
                say yes to the olive
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
