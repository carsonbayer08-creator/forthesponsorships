import type { NetworkingProduct } from "@/types";

export const networkingProducts: NetworkingProduct[] = [
  {
    slug: "sunset-socials",
    name: "Sunset Socials",
    tagline: "After-hours networking designed for meaningful connections.",
    format: "Relaxed, regional, host city varies.",
    audience:
      "20+ law firms in attendance, strong local Morgan & Morgan office presence, regional referral partners included.",
    sponsorship: "Limited sponsorships per event — exact pricing on request.",
    highlights: [
      "Hosted in cities with deep Morgan & Morgan office presence",
      "Curated guest list, not a public RSVP",
      "Sponsor placement built around real conversation, not a stage",
      "Optional 1:1 introductions facilitated by the local M&M team",
    ],
  },
  {
    slug: "all-star-nights",
    name: "All Star Nights",
    tagline: "Premium, invite-only experiences in a private setting.",
    format:
      "Private suite at major sporting events plus exclusive activities — MLB, NBA, and NHL throughout the 2026 season.",
    audience:
      "Curated mix of Morgan & Morgan attorneys and referral partners. Limited to 2 sponsors per event.",
    sponsorship:
      "Suite rentals available across the 2026 sporting calendar. Pricing varies by venue and matchup.",
    highlights: [
      "Two sponsors maximum per night — never a crowd",
      "Hosted in private suites at top venues",
      "Calendar covers MLB, NBA, and NHL through 2026",
      "Carson personally curates the guest list around your goals",
    ],
  },
];

export function getNetworking(slug: string): NetworkingProduct | undefined {
  return networkingProducts.find((n) => n.slug === slug);
}
