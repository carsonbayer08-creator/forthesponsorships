import type { Conference } from "@/types";

export const conferences: Conference[] = [
  {
    slug: "trial-skills-summit",
    name: "Trial Skills Summit",
    tagline: "A two-day CLE-accredited trial skills summit with Keith.",
    dates: "May 12–13, 2026",
    location: "TBD",
    status: "On Sale",
    description:
      "Strategies, tactics, and techniques for succeeding as a trial attorney. CLE-accredited and curated for working trial lawyers who care about winning at the courthouse.",
    whoIsInTheRoom: [
      "Practicing trial attorneys earning CLE credit",
      "Senior litigators from plaintiff firms nationwide",
      "Decision-makers evaluating trial-tech and expert services",
    ],
    venue: "Venue announcing soon — central US location, full event hotel buyout planned.",
  },
  {
    slug: "grow-or-die",
    name: "Grow or Die",
    tagline:
      "An unfiltered breakdown of how John Morgan built the largest injury firm in America.",
    dates: "June 9–10, 2026",
    location: "Wynn Encore Theater, Las Vegas",
    status: "Limited Availability",
    description:
      "Two days revealing the philosophy, strategies, and systems behind explosive, long-term growth — for managing partners, firm owners, and decision-makers in personal injury law.",
    audience: "500–1,000 growth-focused attorneys",
    ratio: "20 exhibitors only · 25–50 attorneys per exhibitor",
    tiers: [
      {
        name: "Presenting",
        price: 200000,
        available: 1,
        sold: 0,
        perks: [
          "Exclusive presenting partner billing across all event marketing",
          "Mainstage speaking slot with John Morgan introduction",
          "Premium booth placement at theater entrance",
          "Private dinner with John Morgan and the Morgan & Morgan executive team",
          "Full attendee list with opt-in contact details",
        ],
      },
      {
        name: "Legend",
        price: 50000,
        available: 4,
        sold: 4,
        perks: [
          "Mainstage panel placement",
          "Premier exhibitor footprint",
          "Hosted hospitality slot inside the Wynn",
          "Full attendee list with opt-in contact details",
        ],
      },
      {
        name: "Platinum",
        price: 20000,
        available: 10,
        sold: 10,
        perks: [
          "Exhibitor footprint inside the theater concourse",
          "Branded networking break sponsorship",
          "Logo placement across signage and marketing assets",
        ],
      },
      {
        name: "Premier",
        price: 10000,
        available: null,
        sold: null,
        perks: [
          "Tabletop exhibitor placement",
          "Logo placement on shared sponsor signage",
          "Two full-conference passes",
        ],
      },
    ],
    whoIsInTheRoom: [
      "Managing partners of plaintiff firms doing $10M–$500M+ annual revenue",
      "Founders and owner-operators looking to scale beyond their current ceiling",
      "Operations and marketing leaders responsible for growth",
      "C-suite leaders making vendor and partnership decisions",
    ],
    included: [
      {
        title: "Exhibition footprint",
        items: [
          "Branded booth space sized to tier",
          "Power, table, and signage included",
          "Setup and tear-down support",
        ],
      },
      {
        title: "Audience access",
        items: [
          "Full conference passes for your team",
          "Curated 1:1 introductions facilitated by Carson",
          "Optional hospitality slots in the Wynn restaurants",
        ],
      },
      {
        title: "Marketing presence",
        items: [
          "Logo across event signage, slides, and the Grow or Die website",
          "Inclusion in pre-event email blasts to the Morgan Connection",
          "Recap content rights for your own channels",
        ],
      },
    ],
    venue:
      "Hosted in the Wynn Encore Theater on the Las Vegas strip, with the full Wynn property as the event hotel.",
  },
  {
    slug: "the-art-of-outsmarting",
    name: "The Art of Outsmarting",
    tagline: "From breakthrough webinar series to live conference experience.",
    dates: "TBD 2026",
    location: "TBD",
    status: "On Sale",
    description:
      "The Art of Outsmarting started as a digital series and grew into a live event. Sponsorship details are being finalized — early partners are locking in pricing now before the official announcement.",
    whoIsInTheRoom: [
      "Plaintiff attorneys who tune in to the webinar series and asked for a live experience",
      "Firm owners looking for a sharper edge in case strategy",
      "Vendors who already partner on the digital series",
    ],
    venue:
      "Date and venue announcing alongside the official launch. Reach out for early-access pricing and first right of refusal on tier placement.",
  },
  {
    slug: "women-in-law",
    name: "Women in Law Summit",
    tagline: "The premier gathering for women shaping the future of plaintiff law.",
    dates: "June 12–14, 2026",
    location: "TBD",
    status: "On Sale",
    description:
      "An exclusive summit for the women leading personal injury firms. Connect with attendees who own the firms, sign the contracts, and decide the vendors.",
    whoIsInTheRoom: [
      "Women managing partners and firm owners",
      "Senior partners leading practice groups inside top plaintiff firms",
      "Rising leaders being groomed for ownership",
    ],
    venue:
      "Venue announcing soon — destination resort format with full event programming, dinners, and curated experiences.",
  },
  {
    slug: "revcon",
    name: "RevCon",
    tagline: "Maximizing case value, from intake through settlement.",
    dates: "September 29, 2026",
    location: "Perelman Performing Arts Center, NYC",
    status: "Limited Availability",
    description:
      "RevCon is an exclusive, one-day gathering of plaintiff law firm leaders with Matt Morgan. 250+ attorneys, 25 sponsors max, 10:1 attorney-to-sponsor ratio. Hosted at the new Perelman PAC at the World Trade Center.",
    audience: "250+ plaintiff attorneys, managing partners, firm owners, C-suite leaders",
    ratio: "10:1 attorney to sponsor",
    tiers: [
      {
        name: "Presenting",
        price: 50000,
        available: 2,
        sold: 2,
        perks: [
          "Mainstage co-presenting billing alongside Matt Morgan",
          "Exclusive 30-minute keynote slot",
          "Full attendee list with opt-in contact details",
          "Reserved VIP seating for your team and clients",
        ],
      },
      {
        name: "Platinum",
        price: 25000,
        available: 4,
        sold: 3,
        perks: [
          "Mainstage panel placement",
          "Premium exhibitor footprint",
          "Branded sponsorship of a major program element",
        ],
      },
      {
        name: "Gold",
        price: 15000,
        available: 9,
        sold: 9,
        perks: [
          "Premium exhibitor footprint",
          "Logo across primary event signage",
          "Reserved seating block",
        ],
      },
      {
        name: "Silver",
        price: 10000,
        available: 7,
        sold: 2,
        perks: [
          "Standard exhibitor footprint",
          "Logo placement across event signage",
          "Two full-conference passes",
        ],
      },
      {
        name: "Experience",
        price: 12000,
        available: 4,
        sold: 2,
        perks: [
          "Branded sponsorship of a curated attendee experience",
          "Recognition during the experience moment",
          "Logo placement on signage and pre-event marketing",
        ],
      },
      {
        name: "Feature+",
        price: 7500,
        available: 6,
        sold: 2,
        perks: [
          "Featured branding moment within the program",
          "Dedicated callout from the mainstage",
          "Logo placement across event signage",
        ],
      },
      {
        name: "Feature",
        price: 5000,
        available: 9,
        sold: 7,
        perks: [
          "Featured branding placement in the program book",
          "Logo on shared sponsor signage",
          "One full-conference pass",
        ],
      },
    ],
    whoIsInTheRoom: [
      "Plaintiff firm owners and managing partners",
      "C-suite operators (CEO, COO, CFO, CMO)",
      "Heads of intake, case management, and operations",
      "Vetted referral partners curated by the Morgan & Morgan team",
    ],
    included: [
      {
        title: "Premier audience",
        items: [
          "10:1 attorney-to-sponsor ratio — guaranteed proximity to decision-makers",
          "Curated guest list, not a public ticket sale",
          "Full attendee list available at qualifying tiers",
        ],
      },
      {
        title: "Iconic venue",
        items: [
          "Hosted at the new Perelman Performing Arts Center at the World Trade Center",
          "Reserved seating blocks for your team and guests",
          "On-site activation space sized to tier",
        ],
      },
      {
        title: "Marketing presence",
        items: [
          "Logo placement across digital and on-site signage",
          "Inclusion in pre-event email blasts to the Morgan Connection",
          "Post-event recap content rights for your own channels",
        ],
      },
    ],
    venue:
      "The Perelman Performing Arts Center at the World Trade Center — a world-class venue purpose-built for high-impact gatherings.",
  },
];

export function getConference(slug: string): Conference | undefined {
  return conferences.find((c) => c.slug === slug);
}
