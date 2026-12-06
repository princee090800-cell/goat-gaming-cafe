// Central business configuration for The G.O.A.T Gaming Café, Bengaluru.
// VERIFIED vs UNVERIFIED is tracked per field. Nothing here is invented:
// see VERIFICATION.md for sources. Edit this file to update rates, specs,
// branches or links — every page reads from here.
export const business = {
  name: "The G.O.A.T Gaming Café",
  shortName: "THE G.O.A.T",
  tagline: "BUILT FOR GREATNESS.",
  campaign: "PLAY. COMPETE. CONNECT.",
  siteUrl: "https://princee090800-cell.github.io/goat-gaming-cafe",
  googleListing: "https://share.google/DAKclU3a6o3aJ7f2H",
  officialSite: "https://www.goatgamingcafe.in/",
  instagramHandle: "@goatgamingcafe",
  instagramUrl: "https://www.instagram.com/goatgamingcafe",
  // Hours: Jayanagar 08:00–23:00 daily VERIFIED via Places lookup
  // (2026-12-06). New BEL Road hours are AS LISTED in the brief — confirm.
  hoursListed: "8:00 AM – 11:00 PM",
  hoursNote: "as listed — please confirm with the café",
  // Ratings vary by source (see VERIFICATION.md) — show the rating only,
  // never a review count, and always link to Google.
  ratings: { jayanagar: "4.7", newBelRoad: "4.5" },
  branches: [
    {
      id: "jayanagar",
      label: "Branch 01 — Jayanagar",
      name: "Jayanagar",
      status: "Open",
      address:
        "94, Aikya Complex, 2nd Floor, 7th Cross, Ashoka Pillar Road, above Domino's Pizza, 1st Block, Jayanagar, Bengaluru, Karnataka 560011, India",
      shortAddress: "Jayanagar, Bengaluru",
      phoneDisplay: "+91 88846 55514",
      phoneHref: "tel:+918884655514",
      whatsappNumber: "918884655514",
      whatsappBase: "https://wa.me/918884655514",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=The+G.O.A.T+Gaming+Cafe+Jayanagar+Bengaluru+560011",
      mapsEmbed:
        "https://www.google.com/maps?q=The+G.O.A.T+Gaming+Cafe+Jayanagar+Bengaluru+560011&output=embed",
      hours: "8:00 AM – 11:00 PM",
      hoursVerified: true,
      rating: "4.7",
      verified: true,
      source: "Places lookup + brief (address, phone, hours verified)",
    },
    {
      id: "new-bel-road",
      label: "Branch 02 — New BEL Road",
      name: "New BEL Road",
      status: "Open",
      address:
        "4th Floor, The Legend, 45, New BEL Road, Mathikere, Bengaluru, Karnataka 560054, India",
      shortAddress: "New BEL Road, Bengaluru",
      phoneDisplay: "+91 96322 05514",
      phoneHref: "tel:+919632205514",
      whatsappNumber: "919632205514",
      whatsappBase: "https://wa.me/919632205514",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=The+G.O.A.T+Gaming+Cafe+New+BEL+Road+Bengaluru+560054",
      mapsEmbed:
        "https://www.google.com/maps?q=The+G.O.A.T+Gaming+Cafe+New+BEL+Road+Bengaluru+560054&output=embed",
      hours: "8:00 AM – 11:00 PM",
      hoursVerified: false,
      rating: "4.5",
      verified: true,
      source: "Brief + Justdial listing (hours as listed — to confirm)",
    },
  ],
  // Jayanagar hardware, as advertised in a public directory listing.
  // ADVERTISED, not owner-confirmed — shown on-site only with that label.
  // NEVER assign Jayanagar specs to New BEL Road.
  advertisedSpecs: {
    source: "As advertised in a public directory listing — to confirm with the café",
    confirmed: false,
    branch: "Jayanagar",
    pcs: "20 high-performance gaming PCs",
    gpu: "NVIDIA RTX 4060",
    display: "Up to 360Hz gaming displays",
    ps5Lounges: "3 private PS5 lounges",
    consoleDisplay: "50-inch console gaming displays",
    racingSimulator: true,
    poolTable: true,
    snacks: true,
  },
  // No prices anywhere on the official site (JS shell, checked 2026-12-06).
  // A third-party case study claims a price board exists in-café but lists
  // no numbers. So: NO rates on this site — enquire everywhere.
  pricing: {
    verified: false,
    note: "No rates are published on the café's official website. Enquire for current rates — the café confirms pricing per branch and per session.",
  },
  // No confirmed game catalogue (official site is a JS shell; wall posters
  // in venue photos are NOT a catalogue). Games page is enquiry-only.
  games: [] as { title: string; genre: string; platform: string; age: string; players: string }[],
  gameRequestGenres: [
    "Tactical Shooter",
    "Sports / Football",
    "Racing",
    "Fighting",
    "Open World",
    "Battle Royale",
    "Party / Casual",
    "Something else",
  ],
  // Real Google reviews, as shown on the café's own official website
  // (goatgamingcafe.in). Quoted with reviewer names, linked to Google.
  reviews: [
    {
      quote:
        "The ambiance here is lively but not overwhelming, which is perfect for gaming. The PS5 setups are flawless, and the controllers are in excellent condition.",
      name: "Harshith Hc",
      source: "Google review, via goatgamingcafe.in",
    },
    {
      quote:
        "Awesome experience, excellent choice of games, best vibe and energy, mouthwatering snacks, very helpful and knowledgeable support staff. Rightfully called the GOAT.",
      name: "Vijay Bhartia",
      source: "Google review, via goatgamingcafe.in",
    },
    {
      quote:
        "Best spot if you want to experience latest games. They have all latest consoles with all the latest games. Perfect spot to pass time with friends.",
      name: "Farhan Musthafa",
      source: "Google review, via goatgamingcafe.in",
    },
    {
      quote:
        "Nice spot to hangout with friends and even the snacks are budget friendly. Maintained clean.",
      name: "Praveen PPB",
      source: "Google review, via goatgamingcafe.in",
    },
  ],
} as const;

export type BranchId = "jayanagar" | "new-bel-road";

export function branchById(id: string) {
  return business.branches.find((b) => b.id === id) ?? business.branches[0];
}

export const BRANCH_STORAGE_KEY = "goat-branch";

export type ExperienceId = "pc" | "ps5" | "racing" | "pool" | "streaming";

export const experiences: {
  id: ExperienceId;
  name: string;
  tagline: string;
  description: string;
  players: string;
  available: boolean;
  note?: string;
  href: string;
}[] = [
  {
    id: "pc",
    name: "PC Gaming",
    tagline: "Great games deserve a great arena.",
    description:
      "High-performance PC gaming in the black-and-red arena — Jayanagar advertises 20 gaming PCs with NVIDIA RTX 4060 graphics and displays up to 360Hz. Confirm current specs with your branch.",
    players: "Solo or squad",
    available: true,
    note: "Jayanagar specs as advertised — to confirm.",
    href: "/pc-gaming",
  },
  {
    id: "ps5",
    name: "PlayStation 5",
    tagline: "Your game. Your space.",
    description:
      "Private PS5 lounges with big-screen console gaming — Jayanagar advertises three private lounges with 50-inch displays. Book a lounge for your squad and play together.",
    players: "1–4 players",
    available: true,
    note: "As advertised — confirm lounge availability.",
    href: "/console-gaming",
  },
  {
    id: "racing",
    name: "Racing Simulator",
    tagline: "Where speed finds its form.",
    description:
      "A racing simulator for drivers who want the wheel. Availability and setup vary by branch — enquire with your branch to confirm the simulator is open for your session.",
    players: "1 driver at a time",
    available: true,
    note: "As advertised — confirm availability per branch.",
    href: "/sim-racing",
  },
  {
    id: "pool",
    name: "Pool",
    tagline: "Chalk up. Break off.",
    description:
      "A red-felt pool table in the heart of the arena — the classic break between sessions. Pool is advertised at the café; confirm table availability with your branch.",
    players: "2 players",
    available: true,
    note: "As advertised — confirm availability per branch.",
    href: "/pool",
  },
  {
    id: "streaming",
    name: "Streaming Room",
    tagline: "Go live from the den.",
    description:
      "A streaming room for creators who want to go live from the café. Room availability and setup are confirmed per branch — enquire before you plan a stream.",
    players: "Solo / small crew",
    available: true,
    note: "Enquire to confirm at your branch.",
    href: "/streaming",
  },
];

export function whatsappLink(message: string, branchId?: string): string {
  const branch = branchId ? branchById(branchId) : business.branches[0];
  return `${branch.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(opts: {
  branch: string;
  experience: string;
  date: string;
  time: string;
  duration: string;
  players: string;
  name: string;
}): string {
  return [
    "Hello The G.O.A.T Gaming Café, I would like to enquire about a gaming session.",
    "",
    `Branch: ${opts.branch}`,
    `Experience: ${opts.experience}`,
    `Preferred date: ${opts.date}`,
    `Preferred time: ${opts.time}`,
    `Duration: ${opts.duration}`,
    `Number of players: ${opts.players}`,
    `Name: ${opts.name}`,
    "",
    "Please confirm availability and pricing.",
  ].join("\n");
}
