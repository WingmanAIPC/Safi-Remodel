"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { InstagramIcon } from "@/components/ui/Icons";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { openDrawer, setContactReason } from "@/lib/events";
import { formatRange } from "@/lib/hours";
import { hours, nav, secondaryNav, site } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 60);
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    setHidden(wide && latest > previous && latest > 520);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onSecondary = (label: string) => {
    if (label === "Jobs") setContactReason("jobs");
    if (label === "Contact") setContactReason("general");
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] pt-[env(safe-area-inset-top)] transition-transform duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        {/* Safari 26 paints its status bar with a solid color sampled once from the fixed element at the top edge.
            A backdrop filter there opts out, leaving the bar translucent so the page shows through as it scrolls. */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-4 backdrop-blur-[0.5px]" />
        <div
          className={`mx-auto flex w-full min-w-0 items-center justify-between gap-3 text-white transition-[max-width,margin,padding,background-color,border-radius,box-shadow] duration-700 ease-[var(--ease-out-expo)] ${
            scrolled || open
              ? "mt-3 max-w-[min(1180px,calc(100%-1.5rem))] rounded-full bg-teal/90 py-2.5 pl-6 pr-2.5 shadow-[0_18px_50px_-20px_rgb(7_72_75/0.6)] backdrop-blur-md"
              : "mt-0 max-w-full rounded-none bg-transparent px-[var(--gutter)] py-6"
          }`}
        >
          <a href="#top" className="shrink-0" aria-label="Safi Wine Bar, back to top" onClick={() => setOpen(false)}>
            <Logo variant="wordmark" decorative className={`w-auto transition-[height] duration-700 ${scrolled || open ? "h-6" : "h-8"}`} />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="eyebrow block rounded-full px-3 py-2 whitespace-nowrap transition-colors hover:text-tangerine xl:px-4">
                    <span className="roll">
                      <span>{link.label}</span>
                      <span aria-hidden>{link.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex min-w-0 items-center gap-2">
            <span className="flex min-w-0 lg:hidden xl:flex">
              <OpenStatus href="#visit" className="border-white/25 whitespace-nowrap text-white/90" />
            </span>
            <button type="button" className="btn btn-tangerine hidden h-11 shrink-0 sm:inline-flex" onClick={() => openDrawer("event-inquiry")}>
              <span className="roll">
                <span>Book an event</span>
                <span aria-hidden>Book an event</span>
              </span>
            </button>
            <button
              type="button"
              className="btn btn-white hidden h-11 min-w-11 shrink-0 px-5 sm:inline-flex lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[95] flex h-[100dvh] max-h-[100dvh] flex-col overflow-hidden bg-teal text-white lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="wrap flex min-h-0 flex-1 flex-col pt-[calc(env(safe-area-inset-top)+6.75rem)] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <ul>
                  {nav.map((link, i) => (
                    <li key={link.href} className="overflow-hidden">
                      <motion.a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="display block max-w-full py-1.5 text-[clamp(1.75rem,8vw,4.25rem)] leading-[0.95] break-words hover:text-tangerine focus-visible:outline-offset-2"
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.06 }}
                      >
                        {link.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 space-y-1 border-t border-white/15 pt-4">
                  {secondaryNav.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} onClick={() => onSecondary(link.label)} className="eyebrow link-u inline-flex min-h-11 items-center">
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={site.links.instagram} target="_blank" rel="noreferrer" className="eyebrow inline-flex min-h-11 items-center gap-2">
                      <InstagramIcon size={16} /> {site.links.instagramHandle}
                    </a>
                  </li>
                </ul>
              </nav>
              <motion.div
                className="mt-5 shrink-0 border-t border-white/15 pt-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease, delay: 0.45 }}
              >
                <p className="eyebrow text-tangerine">Hours &amp; location</p>
                <OpenStatus className="mt-3 max-w-full min-w-0 border-white/25" />
                <address className="mt-4 text-base leading-snug not-italic">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </address>
                <p className="mt-3 text-base leading-relaxed text-white/90">
                  Wed–Sat {formatRange(hours[2])}
                  <span className="text-white/40"> · </span>
                  Sun {formatRange(hours[6])}
                  <span className="text-white/40"> · </span>
                  Mon–Tue Closed
                </p>
                <a
                  href={site.links.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="eyebrow mt-3 inline-flex min-h-11 items-center text-tangerine"
                >
                  Get directions
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
