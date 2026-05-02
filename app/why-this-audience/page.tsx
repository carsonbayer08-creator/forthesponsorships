import type { Metadata } from "next";
import { Building2, CheckCircle2, Crown, Cog, Users } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { StatBand } from "@/components/StatBand";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Why this audience",
  description:
    "55,000 attorneys. 1,000+ daily referrals. 25,000+ active law firms in the Morgan Connection — the buyers, not the bystanders.",
};

const buyerProfiles = [
  {
    icon: Crown,
    title: "Managing partners",
    description:
      "The people running the firm and signing the vendor contracts. Top of the buying committee.",
  },
  {
    icon: Building2,
    title: "Firm owners",
    description:
      "Owner-operators of plaintiff firms doing $10M–$500M+ in revenue, evaluating partners they can grow with.",
  },
  {
    icon: Users,
    title: "C-suite leaders",
    description:
      "CEOs, COOs, CFOs, and CMOs accountable for top-line growth and operational efficiency.",
  },
  {
    icon: Cog,
    title: "Operations leaders",
    description:
      "Heads of intake, case management, and tech who decide which tools the firm actually adopts.",
  },
];

const reasons = [
  {
    title: "High-intent, not high-traffic",
    body: "Attendees opt into curated rooms with strict sponsor caps. Every interaction is closer to a conversation than a cold approach.",
  },
  {
    title: "Decision-makers, not delegates",
    body: "We invite people who can sign. Our average sponsor closes business inside the room, not three months later through a champion.",
  },
  {
    title: "Compounding access",
    body: "Sponsoring a flagship event opens doors to RECESS placements, suite invites, and digital co-marketing. Vendors who renew get cumulative reach.",
  },
  {
    title: "Backed by Morgan & Morgan",
    body: "1,000 attorneys. Tens of thousands of cases. The largest injury firm in America vouching for the audience you're standing in front of.",
  },
];

export default function WhyThisAudiencePage() {
  return (
    <>
      <section className="border-b border-subtle py-20 sm:py-28">
        <Container size="wide">
          <SectionHeader
            eyebrow="Why this audience"
            title="The buyers, not the bystanders."
            description="Most legal-industry sponsorships sell you a logo on a lanyard. Ours sell you direct access to the people deciding which vendors plaintiff firms actually use."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="wide">
          <StatBand
            stats={[
              { value: "55,000", label: "Attorneys in the network" },
              { value: "1,000+", label: "Daily referrals generated" },
              { value: "25,000+", label: "Active law firms in the Morgan Connection" },
            ]}
          />
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container size="wide">
          <SectionHeader
            eyebrow="Buyer profile"
            title="Who actually shows up."
            description="Our events skew owner and operator — not associates and admins. That ratio is intentional, and it's what sponsors are paying for."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {buyerProfiles.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-2xl border border-subtle bg-paper p-7"
                >
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-faint text-ink">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-subtle bg-faint py-20 sm:py-24">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <SectionHeader
              eyebrow="Why partners renew"
              title="What makes this different from the rest of the legal calendar."
            />
            <ul className="space-y-4">
              {reasons.map((r) => (
                <li
                  key={r.title}
                  className="flex items-start gap-4 rounded-2xl border border-subtle bg-paper p-6"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      {r.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container size="wide">
          <SectionHeader
            eyebrow="Past partners"
            title="Vendors who have invested in this audience before."
            description="Logo wall populates here as Carson collects partner approvals."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="flex h-20 items-center justify-center rounded-xl border border-subtle bg-faint text-xs text-muted"
                aria-hidden
              >
                {/* Placeholder logo slot */}
                Logo
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTABanner
        title="See current opportunities."
        description="Conferences, networking, and digital — every inventory item is in one place."
        primaryLabel="Browse opportunities"
        primaryHref="/conferences"
        secondaryHref="/reserve"
        secondaryLabel="Talk to Carson"
      />
    </>
  );
}
