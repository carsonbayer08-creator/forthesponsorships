import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Users,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { StatusBadge } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import { TierTable } from "@/components/TierTable";
import { CTABanner } from "@/components/CTABanner";
import { conferences, getConference } from "@/lib/data/conferences";

export function generateStaticParams() {
  return conferences.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const conference = getConference(slug);
  if (!conference) return {};
  return {
    title: conference.name,
    description: conference.tagline,
  };
}

export default async function ConferenceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const conference = getConference(slug);
  if (!conference) notFound();

  const heroFacts = [
    { icon: Calendar, label: "Dates", value: conference.dates },
    { icon: MapPin, label: "Location", value: conference.location },
    conference.audience
      ? { icon: Users, label: "Audience", value: conference.audience }
      : null,
    conference.ratio
      ? { icon: Building2, label: "Format", value: conference.ratio }
      : null,
  ].filter((x): x is { icon: typeof Calendar; label: string; value: string } =>
    Boolean(x),
  );

  return (
    <>
      <section className="border-b border-subtle bg-faint py-16 sm:py-24">
        <Container size="wide">
          <Link
            href="/conferences"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            <ArrowLeft className="size-4" />
            All conferences
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div>
              <StatusBadge status={conference.status} />
              <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                {conference.name}
              </h1>
              <p className="mt-4 max-w-xl text-lg text-muted">
                {conference.tagline}
              </p>
              <p className="mt-8 max-w-2xl text-base leading-7 text-ink-soft">
                {conference.description}
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={`/reserve?event=${conference.slug}`}
                  size="lg"
                  withArrow
                >
                  Reserve a tier
                </Button>
                <Button
                  href="#tiers"
                  variant="secondary"
                  size="lg"
                >
                  See tier pricing
                </Button>
              </div>
            </div>
            <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-subtle bg-paper p-2 sm:grid-cols-2 lg:grid-cols-1">
              {heroFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="flex items-start gap-3 rounded-xl px-5 py-4"
                  >
                    <Icon className="mt-0.5 size-5 text-accent" />
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </Container>
      </section>

      {conference.whoIsInTheRoom ? (
        <section className="py-20 sm:py-24">
          <Container size="wide">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
              <SectionHeader
                eyebrow="Who's in the room"
                title="The buyers, not the bystanders."
                description="Sponsorships are priced for proximity to people who can sign contracts on the spot. Here's who you'll meet at this event."
              />
              <ul className="space-y-3">
                {conference.whoIsInTheRoom.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 rounded-xl border border-subtle bg-paper p-5 text-sm leading-6 text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ) : null}

      <section id="tiers" className="border-y border-subtle bg-faint py-20 sm:py-24">
        <Container size="wide">
          <SectionHeader
            eyebrow="Sponsorship tiers"
            title="Pricing and live availability."
            description="Inventory updates as tiers fill. Sold-out tiers can join the waitlist — we'll reach out the moment a slot opens."
          />
          <div className="mt-12">
            <TierTable conference={conference} />
          </div>
        </Container>
      </section>

      {conference.included && conference.included.length > 0 ? (
        <section className="py-20 sm:py-24">
          <Container size="wide">
            <SectionHeader
              eyebrow="What's included"
              title="Beyond a logo on a sign."
              description="Every tier comes with three categories of value — physical presence, audience access, and marketing reach."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {conference.included.map((bucket) => (
                <div
                  key={bucket.title}
                  className="rounded-2xl border border-subtle bg-paper p-7"
                >
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {bucket.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {bucket.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {conference.venue ? (
        <section className="py-20 sm:py-24">
          <Container size="wide">
            <div className="grid gap-12 rounded-3xl border border-subtle bg-faint p-8 sm:p-14 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  Venue
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
                  Where it happens.
                </h3>
              </div>
              <p className="text-base leading-7 text-ink-soft">
                {conference.venue}
              </p>
            </div>
          </Container>
        </section>
      ) : null}

      <CTABanner
        title={`Reserve your tier at ${conference.name}.`}
        description="Most premier tiers sell out months in advance. Carson responds to reservation inquiries within 24 hours."
        primaryLabel="Reserve a tier"
        primaryHref={`/reserve?event=${conference.slug}`}
        secondaryHref="/conferences"
        secondaryLabel="See other events"
      />

      <section className="pb-20">
        <Container size="wide">
          <Link
            href="/conferences"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            <ArrowLeft className="size-4" />
            All conferences
            <ArrowRight className="hidden size-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
