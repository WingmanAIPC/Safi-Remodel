import Image from "next/image";
import type { CSSProperties } from "react";
import { HoursTable } from "@/components/ui/HoursTable";
import { ArrowUpRight } from "@/components/ui/Icons";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

/** Positions (in % of the 3:2 map) come from the OpenStreetMap render in /public/images/otr-map.svg. */
const STREETS = [
  { name: "Republic St", x: 50.8, y: 33.4, r: 78.8 },
  { name: "Vine St", x: 61.4, y: 62.2, r: 78.9 },
  { name: "Race St", x: 50.7, y: 85, r: 78.9 },
  { name: "Elm St", x: 30.2, y: 34.8, r: 78.4 },
  { name: "Walnut St", x: 73.5, y: 50, r: 78.8 },
  { name: "Central Pkwy", x: 14.4, y: 26.4, r: 78.7 },
  { name: "14th St", x: 62, y: 44.6, r: -11.3 },
  { name: "12th St", x: 57.7, y: 89, r: -11 },
  { name: "Liberty St", x: 34.1, y: 12.8, r: 4.3 },
];

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="relative scroll-mt-28 overflow-hidden bg-teal text-white">
      <div className="wrap py-24 sm:py-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-tangerine" data-reveal>
              (06) Hours &amp; location
            </p>
            <SplitText
              as="h2"
              id="visit-title"
              className="display mt-6 text-[clamp(3rem,6.4vw,6.8rem)]"
              text={"Find us on\n*Republic Street*."}
            />

            <div className="mt-10 flex items-center gap-5" data-reveal>
              <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-teal ring-1 ring-white/15">
                <LazyVideo src="/videos/candle.mp4" poster="/videos/candle.jpg" className="size-full scale-[1.6] object-cover object-[70%_50%] mix-blend-screen" />
              </div>
              <div>
                <OpenStatus className="border-white/25" />
                <p className="script mt-2 text-[1.9rem] leading-none text-white/80">we&apos;ll leave a light on</p>
              </div>
            </div>

            <div data-reveal>
              <HoursTable className="mt-10" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <a
                href={site.links.directions}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-[3/2] overflow-hidden rounded-[1.5rem] ring-1 ring-white/10"
                aria-label="Open directions to Safi Wine Bar in Google Maps"
                data-cursor="Directions"
                data-reveal="clip"
              >
                <div className="absolute inset-0">
                  <div className="absolute inset-0 origin-[52%_52%] transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]">
                    <Image src="/images/otr-map.svg" alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" />
                    {STREETS.map((street) => (
                      <span
                        key={street.name}
                        aria-hidden
                        className="map-label absolute font-mono text-[clamp(0.5rem,0.9vw,0.66rem)] tracking-[0.18em] whitespace-nowrap text-white/90 uppercase"
                        style={{ left: `${street.x}%`, top: `${street.y}%`, "--r": `${street.r}deg` } as CSSProperties}
                      >
                        {street.name}
                      </span>
                    ))}
                    <span
                      aria-hidden
                      className="map-label absolute rounded-full bg-teal px-2.5 py-1 font-mono text-[clamp(0.5rem,0.9vw,0.66rem)] tracking-[0.18em] whitespace-nowrap text-tangerine uppercase"
                      style={{ left: "42.8%", top: "73.5%", "--r": "-11deg" } as CSSProperties}
                    >
                      Washington Park
                    </span>
                    <span aria-hidden className="absolute top-[52%] left-[52%]">
                      <span className="absolute -top-8 -left-8 size-16 animate-[pin-pulse_2.6s_ease-out_infinite] rounded-full bg-tangerine/40" />
                      <span className="absolute -top-3 -left-3 size-6 rounded-full border-[3px] border-white bg-tangerine shadow-lg" />
                    </span>
                  </div>
                  <span className="absolute top-5 left-5 flex items-center gap-3 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-teal shadow-lg">
                    <span className="flex size-8 items-center justify-center rounded-full bg-tangerine text-white">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                      </svg>
                    </span>
                    <span className="eyebrow text-[0.62rem]">Safi · 14th &amp; Republic</span>
                  </span>
                </div>
              </a>
              <p
                className="fine absolute top-4 right-4 rounded-full bg-teal/80 px-3 py-1.5 text-[0.58rem] text-white/60 backdrop-blur-sm"
                data-reveal="fade"
                style={{ "--delay": "900ms" } as CSSProperties}
              >
                ©{" "}
                <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-white hover:underline">
                  OpenStreetMap
                </a>{" "}
                contributors
              </p>
            </div>

            <div className="flex flex-col gap-12 sm:flex-row sm:items-start sm:gap-10">
              <figure
                className="relative z-10 -mt-10 ml-[6%] w-[46%] max-w-[15rem] shrink-0 rotate-[-5deg] bg-white p-2.5 pb-10 text-teal shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] sm:-mt-20 sm:w-[36%]"
                data-reveal
                style={{ "--delay": "300ms" } as CSSProperties}
              >
                <div className="relative aspect-[9/14] overflow-hidden">
                  <Image
                    src="/images/ig-blade-sign.webp"
                    alt="Safi's round hanging sign on the brick building at 1401 Republic Street"
                    fill
                    sizes="(min-width: 640px) 15rem, 46vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="script absolute inset-x-0 bottom-0 text-center text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.4] text-burnt">
                  look for the sign
                </figcaption>
              </figure>

              <div className="grid flex-1 gap-10 sm:pt-14" data-reveal>
                <div>
                  <p className="eyebrow text-white/60">Address</p>
                  <address className="mt-3 text-lg leading-relaxed not-italic">
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region} {site.address.postalCode}
                  </address>
                  <a href={site.links.directions} target="_blank" rel="noreferrer" className="eyebrow mt-4 inline-flex items-center gap-2 text-tangerine hover:text-white">
                    Get directions <ArrowUpRight size={12} />
                  </a>
                </div>
                <div>
                  <p className="eyebrow text-white/60">Call us</p>
                  <a href={site.phoneHref} className="display link-u mt-3 inline-block text-[1.9rem] leading-tight">
                    {site.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
