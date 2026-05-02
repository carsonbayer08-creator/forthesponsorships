import type { DigitalProperty } from "@/types";

export const digitalProperties: DigitalProperty[] = [
  {
    slug: "million-dollar-breakdown",
    name: "The Million Dollar Breakdown",
    tagline:
      "Morgan & Morgan trial attorneys break down their biggest cases — on camera, in detail.",
    status: "Active",
    format: "Monthly video series, six episodes annually",
    description:
      "A long-form video series where Morgan & Morgan's top trial attorneys walk through how they built and won their highest-value cases. The audience is plaintiff attorneys looking for tactical playbooks they can apply tomorrow.",
    stats: [
      { label: "Avg. attendees per episode", value: "985" },
      { label: "Avg. registrants per episode", value: "1,600" },
      { label: "Emails sent per episode", value: "200K" },
      { label: "Avg. open rate", value: "30%" },
      { label: "Banner clicks per episode", value: "450" },
      { label: "Social impressions per episode", value: "300K+" },
    ],
    sponsorshipNote:
      "Title sponsor and supporting sponsor tiers available per episode and on a series-wide basis. Title sponsors get on-air billing, dedicated email placement, and lead capture from registrations.",
  },
  {
    slug: "morganology",
    name: "Morganology",
    tagline: "Inside the Morgan operating system.",
    status: "Coming Soon",
    format: "TBD",
    description:
      "Morganology is the next digital property in development from Carson and the Morgan & Morgan Strategic Partnerships team. Format and launch details coming soon. Founding sponsors get first right of refusal on tier placement.",
    sponsorshipNote:
      "Inquire about Morganology sponsorship — limited founding partner slots available before public launch.",
  },
  {
    slug: "the-art-of-outsmarting-webinar",
    name: "The Art of Outsmarting Webinar",
    tagline: "The original webinar series that grew into a live conference.",
    status: "Active",
    format: "Recurring webinar series",
    description:
      "The webinar series that started it all. Plaintiff attorneys tune in for sharp tactical breakdowns on case strategy, negotiation, and the unconventional plays that change outcomes. The conference grew out of the demand from this audience.",
    sponsorshipNote:
      "Sponsorship slots open per episode and on a series-wide basis. Inquire for current opportunities.",
  },
  {
    slug: "recess-newsletter",
    name: "RECESS Newsletter",
    tagline: "Email straight to 55,000 attorneys in the Morgan Connection.",
    status: "Active",
    format: "Email newsletter to the Morgan Connection database",
    description:
      "RECESS is the newsletter that lands in the inbox of the Morgan Connection — 55,000 attorneys including managing partners, firm owners, and operations leaders across plaintiff law.",
    stats: [
      { label: "Subscribers", value: "55,000" },
      { label: "Audience", value: "Plaintiff attorneys" },
      { label: "Cadence", value: "Recurring" },
    ],
    sponsorshipNote:
      "Per-issue sponsor placements and dedicated sends available. Pricing scales with placement and exclusivity.",
  },
];

export function getDigital(slug: string): DigitalProperty | undefined {
  return digitalProperties.find((d) => d.slug === slug);
}
