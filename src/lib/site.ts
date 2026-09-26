export const site = {
  name: "Safi Wine Bar",
  shortName: "Safi",
  tagline: "OTR's neighborhood wine bar",
  description:
    "Safi is OTR's neighborhood wine bar in Cincinnati, offering global wines, cocktails, and snacks in a relaxed, welcoming space!",
  url: "https://www.safiwinebar.com",
  phone: "(513) 763-1201",
  phoneHref: "tel:+15137631201",
  address: {
    street: "1401 Republic Street",
    city: "Cincinnati",
    region: "OH",
    postalCode: "45202",
    neighborhood: "Over-the-Rhine",
  },
  geo: { lat: 39.110524, lng: -84.51632 },
  links: {
    instagram: "https://www.instagram.com/safiwinebar",
    instagramHandle: "@safiwinebar",
    giftCards: "https://www.toasttab.com/safi-wine-bar/giftcards",
    eventKit: "https://salazarcincinnati.my.canva.site/safi-private-events",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=1401+Republic+Street,+Cincinnati,+OH+45202",
    mapEmbed:
      "https://www.google.com/maps?q=Safi+Wine+Bar,+1401+Republic+Street,+Cincinnati,+OH+45202&z=16&output=embed",
  },
  sisters: [
    { name: "Mitas", href: "https://www.mitas.co/", logo: "/brand/sister-mitas.png", ratio: 576 / 133 },
    { name: "Daylily Deli", href: "https://www.daylilydeli.com/", logo: "/brand/sister-daylily.png", ratio: 1 },
  ],
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Private Events", href: "#events" },
  { label: "Gift Cards", href: "#gift-cards" },
  { label: "Hours & Location", href: "#visit" },
] as const;

export const secondaryNav = [
  { label: "Jobs", href: "#say-hello" },
  { label: "Contact", href: "#say-hello" },
  { label: "Email Signup", href: "#newsletter" },
] as const;

/** 0 = Sunday … 6 = Saturday. Times are minutes after midnight, America/New_York. */
export type DayHours = { day: number; label: string; short: string; open: number | null; close: number | null };

const h = (hour: number, minute = 0) => hour * 60 + minute;

export const hours: DayHours[] = [
  { day: 1, label: "Monday", short: "Mon", open: null, close: null },
  { day: 2, label: "Tuesday", short: "Tue", open: null, close: null },
  { day: 3, label: "Wednesday", short: "Wed", open: h(16), close: h(23) },
  { day: 4, label: "Thursday", short: "Thu", open: h(16), close: h(23) },
  { day: 5, label: "Friday", short: "Fri", open: h(16), close: h(23) },
  { day: 6, label: "Saturday", short: "Sat", open: h(16), close: h(23) },
  { day: 0, label: "Sunday", short: "Sun", open: h(14), close: h(21) },
];

export const timezone = "America/New_York";

export const eventTypes = [
  "Alumni",
  "Bachelor / Bachelorette",
  "Birthday",
  "Cocktail Reception",
  "Corporate Lunch",
  "Engagement",
  "Fundraiser",
  "Graduation",
  "Holiday",
  "Meeting / Presentation",
  "Photo / Film Shoot",
  "Private Dinner",
  "Rehearsal Dinner",
  "Shower",
  "Sporting Event",
  "Wedding",
  "Other",
] as const;
