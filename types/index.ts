export type EventStatus = "On Sale" | "Limited Availability" | "Sold Out";

export type TierAvailability = "Available" | "Limited" | "Sold Out" | "Inquire";

export type SponsorshipTier = {
  name: string;
  price: number;
  available: number | null;
  sold: number | null;
  perks?: string[];
};

export type Conference = {
  slug: string;
  name: string;
  tagline: string;
  dates: string;
  location: string;
  status: EventStatus;
  description: string;
  audience?: string;
  ratio?: string;
  tiers?: SponsorshipTier[];
  whoIsInTheRoom?: string[];
  included?: { title: string; items: string[] }[];
  venue?: string;
};

export type DigitalProperty = {
  slug: string;
  name: string;
  tagline: string;
  status: "Active" | "Coming Soon";
  format: string;
  description: string;
  stats?: { label: string; value: string }[];
  sponsorshipNote: string;
};

export type NetworkingProduct = {
  slug: string;
  name: string;
  tagline: string;
  format: string;
  audience: string;
  sponsorship: string;
  highlights: string[];
};

export function tierStatus(tier: SponsorshipTier): TierAvailability {
  if (tier.available === null || tier.sold === null) return "Inquire";
  const remaining = tier.available - tier.sold;
  if (remaining <= 0) return "Sold Out";
  if (remaining / tier.available <= 0.34) return "Limited";
  return "Available";
}

export function tierRemaining(tier: SponsorshipTier): number | null {
  if (tier.available === null || tier.sold === null) return null;
  return Math.max(0, tier.available - tier.sold);
}
