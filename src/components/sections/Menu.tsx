"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { SplitText } from "@/components/ui/SplitText";
import { onShowMenu, type MenuTab } from "@/lib/events";
import {
  bottleNote,
  drinks,
  food,
  wineStyles,
  wines,
  winesByStyle,
  type DietTag,
  type MenuGroup,
  type MenuItem,
  type Wine,
  type WineStyle,
} from "@/lib/menu";

const TABS: { id: MenuTab; label: string }[] = [
  { id: "food", label: "Food" },
  { id: "drinks", label: "Cocktails & Beer" },
  { id: "bottles", label: "Bottle List" },
];

const TAG_LABEL: Record<DietTag, { short: string; long: string }> = {
  vegan: { short: "V", long: "vegan" },
  gf: { short: "GF", long: "gluten free" },
};

const ease = [0.16, 1, 0.3, 1] as const;

export function Menu() {
  const [tab, setTab] = useState<MenuTab>("food");
  const [style, setStyle] = useState<WineStyle | "all">("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lenis = useLenis();

  useEffect(
    () =>
      onShowMenu((request) => {
        setTab(request.tab);
        if (request.style) setStyle(request.style);
        const target = document.getElementById("menu");
        if (!target) return;
        if (lenis) lenis.scrollTo(target, { duration: 1.6 });
        else target.scrollIntoView({ behavior: "smooth" });
      }),
    [lenis],
  );

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.findIndex((t) => t.id === tab);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TABS.length - 1;
    else return;
    event.preventDefault();
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative scroll-mt-28 bg-white text-teal">
      <div className="wrap py-24 sm:py-32">
        <header className="grid grid-cols-[minmax(0,1fr)] items-end gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow text-burnt" data-reveal>
              (03) Menus
            </p>
            <SplitText as="h2" id="menu-title" className="display mt-6 text-[clamp(3.2rem,8vw,8.5rem)]" text={"Pour, *snack*,\nrepeat."} />
          </div>
          <div className="min-w-0 lg:col-span-5 lg:justify-self-end" data-reveal>
            <div
              role="tablist"
              aria-label="Menus"
              onKeyDown={onTabKey}
              data-lenis-prevent
              className="no-scrollbar flex w-full min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-full border border-teal/20 p-1.5"
            >
              {TABS.map((t, i) => {
                const active = t.id === tab;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`menu-tab-${t.id}`}
                    aria-selected={active}
                    aria-controls={`menu-panel-${t.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setTab(t.id)}
                    className={`eyebrow relative flex-auto rounded-full px-3 py-3.5 text-[0.62rem] tracking-[0.1em] whitespace-nowrap max-[360px]:px-2 max-[360px]:tracking-[0.04em] transition-colors duration-500 sm:flex-none sm:px-6 sm:text-[0.72rem] sm:tracking-[0.18em] ${
                      active ? "text-white" : "text-teal hover:text-tangerine"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="menu-tab-pill"
                        className="absolute inset-0 rounded-full bg-teal"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            role="tabpanel"
            id={`menu-panel-${tab}`}
            aria-labelledby={`menu-tab-${tab}`}
            className="mt-16 sm:mt-20"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease }}
          >
            {tab === "food" && <FoodPanel />}
            {tab === "drinks" && <DrinksPanel />}
            {tab === "bottles" && <BottlesPanel style={style} onStyle={setStyle} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- Panels ---------- */

function FoodPanel() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-12 lg:gap-10">
      <aside className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <div className="relative">
            <div className="arch relative aspect-[4/5] overflow-hidden bg-teal">
              <LazyVideo
                src="/videos/small-plates.mp4"
                poster="/videos/small-plates.jpg"
                className="size-full object-cover"
              />
            </div>
            <figure className="absolute -right-1 -bottom-12 w-[46%] -rotate-[6deg] bg-white p-2.5 pb-9 shadow-[0_30px_60px_-25px_rgb(7_72_75/0.55)] sm:-right-8">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/ig-fries-martini.webp"
                  alt="Crinkle cut fries with fry sauce, harissa carrots, and a martini"
                  fill
                  sizes="(min-width: 1024px) 18vw, 46vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="script absolute inset-x-0 bottom-0 text-center text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.35] text-burnt">
                fries &amp; a martini
              </figcaption>
            </figure>
          </div>
        </div>
      </aside>
      <div className="lg:col-span-7 lg:pl-6">
        {food.map((group) => (
          <MenuList key={group.title} group={group} />
        ))}
        <DietLegend />
      </div>
    </div>
  );
}

function DrinksPanel() {
  const [cocktails, ...rest] = drinks;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7 lg:pr-6">
        <MenuList group={cocktails} large />
        <div className="mt-16 grid gap-14 sm:grid-cols-2 sm:gap-10">
          {rest.map((group) => (
            <MenuList key={group.title} group={group} compact />
          ))}
        </div>
      </div>
      <aside className="order-first lg:order-none lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-teal">
            <LazyVideo src="/videos/cocktails.mp4" poster="/videos/cocktails.jpg" className="size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal/85 to-transparent p-6 pt-20 text-white">
              <p className="script text-[2.6rem] leading-none text-tangerine">shaken, stirred, poured</p>
              <p className="eyebrow mt-3 text-white/80">Five house cocktails, local beer &amp; proper NA</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function BottlesPanel({ style, onStyle }: { style: WineStyle | "all"; onStyle: (s: WineStyle | "all") => void }) {
  const filters: { id: WineStyle | "all"; label: string; count: number }[] = [
    { id: "all", label: "All", count: wines.length },
    ...wineStyles.map((s) => ({ id: s.id, label: s.label, count: winesByStyle(s.id).length })),
  ];
  const visible = style === "all" ? wineStyles : wineStyles.filter((s) => s.id === style);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-12 lg:gap-10">
      <aside className="lg:col-span-4">
        <div className="space-y-8 lg:sticky lg:top-28">
          <div className="relative mx-auto aspect-[9/14] max-w-[22rem] overflow-hidden rounded-full bg-teal lg:mx-0">
            <LazyVideo src="/videos/cork.mp4" poster="/videos/cork.jpg" className="size-full object-cover" />
          </div>
          <div className="relative flex items-center gap-5 rounded-[1.25rem] bg-tangerine p-5 text-white">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-full">
              <Image src="/images/ig-bottle-box.webp" alt="Bottles packed in a box to take home" fill sizes="96px" className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="display text-[1.9rem] leading-none">
                $20 off <em>to-go</em>
              </p>
              <p className="mt-2 text-sm leading-snug text-white/90">{bottleNote}</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0 lg:col-span-8 lg:pl-6">
        <div className="no-scrollbar flex min-w-0 max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-2 sm:flex-wrap" role="group" aria-label="Filter by style" data-lenis-prevent>
          {filters.map((f) => {
            const active = f.id === style;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => onStyle(f.id)}
                className={`eyebrow min-h-11 shrink-0 rounded-full border px-4 py-2.5 transition-colors duration-500 ${
                  active ? "border-teal bg-teal text-white" : "border-teal/20 hover:border-tangerine hover:text-tangerine"
                }`}
              >
                {f.label} <span className={active ? "text-tangerine" : "text-teal/50"}>{f.count}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={style}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease }}
          >
            {visible.map((s) => (
              <div key={s.id} className="mt-12">
                <div className="flex items-end justify-between gap-4 border-b-2 border-teal pb-4">
                  <h3 className="display flex items-center gap-4 text-[clamp(2rem,3.4vw,3rem)] leading-none">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-full border border-teal/15 bg-white">
                      <Image src={s.image} alt="" fill sizes="44px" className="scale-[1.6] object-cover" />
                    </span>
                    {s.label}
                  </h3>
                  <span className="eyebrow pb-1 text-teal/60">{winesByStyle(s.id).length} bottles</span>
                </div>
                <ul>
                  {winesByStyle(s.id).map((wine) => (
                    <WineRow key={`${wine.producer}-${wine.cuvee}`} wine={wine} />
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="fine mt-10 text-teal/60">The list is always evolving. Ask us what&apos;s pouring tonight.</p>
      </div>
    </div>
  );
}

/* ---------- Rows ---------- */

function MenuList({ group, large = false, compact = false }: { group: MenuGroup; large?: boolean; compact?: boolean }) {
  return (
    <div>
      <div className="flex items-end justify-between border-b-2 border-teal pb-4">
        <h3 className={`display leading-none ${compact ? "text-[2rem]" : "text-[clamp(2.2rem,3.6vw,3.2rem)]"}`}>{group.title}</h3>
        <span className="eyebrow pb-1 text-teal/60">{group.items.length} items</span>
      </div>
      <ul>
        {group.items.map((item) => (
          <MenuRow key={item.name} item={item} large={large} compact={compact} />
        ))}
      </ul>
    </div>
  );
}

function MenuRow({ item, large, compact }: { item: MenuItem; large: boolean; compact: boolean }) {
  return (
    <li className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-teal/12 py-5 sm:gap-x-6">
      <div className="min-w-0 transition-transform duration-700 ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:translate-x-2">
        <h4
          className={`display leading-tight break-words ${compact ? "text-[1.3rem]" : large ? "text-[clamp(1.6rem,2.2vw,2rem)]" : "text-[clamp(1.4rem,1.9vw,1.75rem)]"}`}
        >
          <span
            aria-hidden
            className="inline-block w-0 overflow-hidden align-middle whitespace-nowrap text-tangerine transition-[width] duration-700 ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:w-[1.15em]"
          >
            ✦
          </span>
          {item.name}
          {item.tags?.map((tag) => (
            <abbr
              key={tag}
              title={TAG_LABEL[tag].long}
              className="ml-2 inline-block -translate-y-1 rounded-full border border-teal/30 px-1.5 py-0.5 align-middle font-mono text-[0.58rem] tracking-[0.1em] no-underline"
            >
              {TAG_LABEL[tag].short}
            </abbr>
          ))}
        </h4>
        {item.description && <p className="mt-1.5 text-[0.95rem] leading-relaxed text-teal/70">{item.description}</p>}
      </div>
      <p className="font-mono text-[0.9rem] whitespace-nowrap">
        {item.sizes ? (
          item.sizes.map((size) => (
            <span key={size.label} className="block text-right">
              <span className="text-teal/55">{size.label}</span> <span className="text-teal/45">$</span>
              {size.price}
            </span>
          ))
        ) : (
          <>
            <span className="text-teal/45">$</span>
            {item.price}
          </>
        )}
      </p>
    </li>
  );
}

function WineRow({ wine }: { wine: Wine }) {
  return (
    <li className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-teal/12 py-4 sm:gap-x-6">
      <div className="min-w-0 transition-transform duration-700 ease-[var(--ease-out-expo)] [@media(hover:hover)]:group-hover:translate-x-2">
        <p className="display text-[1.35rem] leading-tight break-words">
          {wine.producer}
          {wine.cuvee && <em className="text-teal/75"> {wine.cuvee}</em>}
        </p>
        <p className="mt-1 font-mono text-[0.66rem] tracking-[0.12em] break-words text-teal/60 uppercase">
          {wine.grapes} <span className="text-tangerine">/</span> {wine.region}, {wine.country}
        </p>
      </div>
      <p className="font-mono text-[0.9rem] whitespace-nowrap">
        <span className="text-teal/45">$</span>
        {wine.price}
        {wine.format && <span className="ml-1.5 rounded-full bg-teal/8 px-1.5 py-0.5 text-[0.65rem] text-teal/70">{wine.format}</span>}
      </p>
    </li>
  );
}

function DietLegend() {
  return (
    <p className="fine mt-8 flex flex-wrap gap-x-6 gap-y-2 text-teal/60">
      {Object.values(TAG_LABEL).map((tag) => (
        <span key={tag.short} className="flex items-center gap-2">
          <span className="rounded-full border border-teal/30 px-1.5 py-0.5 font-mono text-[0.58rem] tracking-[0.1em]">{tag.short}</span>
          {tag.long}
        </span>
      ))}
    </p>
  );
}
