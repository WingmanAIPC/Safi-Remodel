import type { CSSProperties } from "react";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { HoursTable } from "@/components/ui/HoursTable";
import { ArrowUpRight, InstagramIcon } from "@/components/ui/Icons";
import { SplitText } from "@/components/ui/SplitText";
import { nav, secondaryNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-teal text-white">
      <div className="wrap pt-24 sm:pt-32">
        <div id="newsletter" className="grid scroll-mt-28 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-tangerine" data-reveal>
              Email signup
            </p>
            <SplitText as="h2" className="display mt-6 text-[clamp(3rem,6vw,6rem)]" text={"Stay in\n*the loop*."} />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/75" data-reveal>
              New bottles, events, and the occasional party, straight to your inbox.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4" data-reveal>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-24 grid gap-12 border-t border-white/15 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-white/55">Visit</p>
            <address className="mt-4 leading-relaxed not-italic">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </address>
            <a href={site.links.directions} target="_blank" rel="noreferrer" className="eyebrow mt-4 inline-flex items-center gap-2 text-tangerine hover:text-white">
              Directions <ArrowUpRight size={12} />
            </a>
            <a href={site.phoneHref} className="link-u mt-5 block w-fit">
              {site.phone}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-white/55">Hours</p>
            <HoursTable compact className="mt-3 max-w-[15rem]" />
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="eyebrow text-white/55">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem]">
              {[...nav, ...secondaryNav].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="link-u">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.links.giftCards} target="_blank" rel="noreferrer" className="link-u">
                  Buy gift cards
                </a>
              </li>
            </ul>
            <a href={site.links.instagram} target="_blank" rel="noreferrer" className="eyebrow mt-6 inline-flex items-center gap-2 hover:text-tangerine">
              <InstagramIcon size={16} /> {site.links.instagramHandle}
            </a>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-white/55">Sister restaurants</p>
            <ul className="mt-5 flex items-center gap-8">
              {site.sisters.map((sister) => (
                <li key={sister.name}>
                  <a
                    href={sister.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={sister.name}
                    className="block bg-white/85 transition-colors hover:bg-tangerine"
                    style={
                      {
                        height: sister.ratio > 2 ? "1.6rem" : "3.6rem",
                        aspectRatio: sister.ratio,
                        maskImage: `url(${sister.logo})`,
                        WebkitMaskImage: `url(${sister.logo})`,
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                        maskPosition: "center",
                        WebkitMaskPosition: "center",
                      } as CSSProperties
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 px-[var(--gutter)] sm:mt-28" data-split aria-hidden>
        <Logo variant="wordmark" decorative className="h-auto w-full" />
      </div>

      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-xs text-white/55">
        <p>
          © {new Date().getFullYear()} {site.name}. {site.tagline}.
        </p>
        <a href="#top" className="eyebrow hover:text-tangerine">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
