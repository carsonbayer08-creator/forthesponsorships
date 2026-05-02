import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Compass,
  MonitorPlay,
  Quote,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { StatBand } from "@/components/StatBand";
import { SectionHeader } from "@/components/SectionHeader";
import { ConferenceCard } from "@/components/ConferenceCard";
import { CTABanner } from "@/components/CTABanner";
import { conferences } from "@/lib/data/conferences";

const valueProps = [
  {
    icon: Target,
    title: "Curated audience",
    description:
      "Every event and digital property is built around plaintiff law decision-makers — not a public ticket sale.",
  },
  {
    icon: Compass,
    title: "Direct access",
    description:
      "1:1 introductions facilitated by Carson. Hospitality formats designed for real conversation, not a booth shuffle.",
  },
  {
    icon: Trophy,
    title: "Measurable ROI",
    description:
      "Tracked attendance, registration data, lead capture, and post-event recaps — so partnership performance is provable.",
  },
];

const opportunityCards = [
  {
    href: "/conferences",
    eyebrow: "Conferences",
    title: "Five flagship events in 2026",
    description:
      "Grow or Die, RevCon, Trial Skills Summit, Women in Law, and The Art of Outsmarting — premier rooms with strict sponsor caps.",
    icon: CalendarDays,
    meta: "5 events",
  },
  {
    href: "/networking",
    eyebrow: "Networking",
    title: "Sunset Socials & All Star Nights",
    description:
      "After-hours regionals plus invite-only suites at MLB, NBA, and NHL games throughout 2026.",
    icon: Sparkles,
    meta: "Year-round",
  },
  {
    href: "/digital",
    eyebrow: "Digital",
    title: "Four owned properties",
    description:
      "The Million Dollar Breakdown, Morganology, The Art of Outsmarting webinar, and the RECESS newsletter.",
    icon: MonitorPlay,
    meta: "55K reach",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Opportunities />
      <ValueProps />
      <Testimonial />
      <CTABanner
        title="Ready to reserve?"
        description="Most premier tiers sell out months in advance. Lock placement before your competitors do."
        primaryLabel="Reserve a tier"
        secondaryHref="/conferences"
        secondaryLabel="Browse opportunities"
      />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-subtle">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(800px 400px at 80% 0%, rgba(184,134,11,0.08), transparent), radial-gradient(700px 380px at 0% 100%, rgba(11,18,32,0.06), transparent)",
        }}
      />
      <Container size="wide" className="py-24 sm:py-32">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Morgan &amp; Morgan Strategic Partnerships · The League
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Strategic partnerships with the largest injury law firm in America.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            55,000 attorneys. 1,000+ referrals daily. The unfair advantage for
            legal service providers who want real access to decision-makers.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#opportunities" size="lg" withArrow>
              Browse opportunities
            </Button>
            <Button href="/reserve" variant="secondary" size="lg">
              Talk to Carson
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="wide">
        <StatBand
          stats={[
            { value: "55,000", label: "Attorneys in the network" },
            { value: "1,000+", label: "Referrals generated daily" },
            { value: "$1M+", label: "Annual sponsorship investment" },
          ]}
        />
      </Container>
    </section>
  );
}

function Opportunities() {
  const upcoming = conferences.slice(0, 3);
  return (
    <section id="opportunities" className="py-16 sm:py-24">
      <Container size="wide">
        <SectionHeader
          eyebrow="What we sell"
          title="Three ways to put your brand in front of plaintiff law."
          description="Choose the format that fits your goals. Every opportunity is built around proximity to firm decision-makers."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {opportunityCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group relative flex flex-col rounded-2xl border border-subtle bg-paper p-7 transition-all hover:border-ink hover:shadow-[0_1px_2px_rgba(11,18,32,0.04),0_8px_24px_rgba(11,18,32,0.06)]"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex size-10 items-center justify-center rounded-xl bg-faint text-ink">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted">
                    {card.meta}
                  </span>
                </div>
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  {card.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {card.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                  Explore
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-20">
          <div className="flex items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Featured events"
              title="Premier conferences for 2026."
            />
            <Link
              href="/conferences"
              className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline sm:inline-flex"
            >
              See all five
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((c) => (
              <ConferenceCard key={c.slug} conference={c} />
            ))}
          </div>
          <div className="mt-8 sm:hidden">
            <Link
              href="/conferences"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              See all five conferences
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ValueProps() {
  return (
    <section className="border-y border-subtle bg-faint py-20 sm:py-28">
      <Container size="wide">
        <SectionHeader
          eyebrow="Why partner with us"
          title="Built for vendors who want real access — not a booth in a hallway."
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="rounded-2xl border border-subtle bg-paper p-7"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-ink text-paper">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="py-20 sm:py-28">
      <Container size="narrow" className="text-center">
        <Quote
          aria-hidden
          className="mx-auto size-8 text-accent"
        />
        <p className="mt-6 text-2xl leading-9 text-ink sm:text-3xl sm:leading-[1.35]">
          {/* TODO: replace with real vendor testimonial once Carson collects one */}
          &ldquo;Vendor testimonial coming soon. We&rsquo;re collecting these from
          partners who&rsquo;ve already seen ROI from a 2025 sponsorship — drop in
          here once the first one lands.&rdquo;
        </p>
        <p className="mt-6 text-sm text-muted">
          Sponsor logos and named testimonials populate here in v1.1.
        </p>
      </Container>
    </section>
  );
}
