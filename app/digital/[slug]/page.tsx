import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import { StatBand } from "@/components/StatBand";
import { CTABanner } from "@/components/CTABanner";
import { digitalProperties, getDigital } from "@/lib/data/digital";

export function generateStaticParams() {
  return digitalProperties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getDigital(slug);
  if (!property) return {};
  return {
    title: property.name,
    description: property.tagline,
  };
}

export default async function DigitalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getDigital(slug);
  if (!property) notFound();

  return (
    <>
      <section className="border-b border-subtle bg-faint py-16 sm:py-24">
        <Container size="wide">
          <Link
            href="/digital"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            <ArrowLeft className="size-4" />
            All digital properties
          </Link>
          <div className="mt-8 max-w-3xl">
            <Badge
              className={
                property.status === "Active"
                  ? "bg-success-soft text-success"
                  : "bg-accent-soft text-accent"
              }
            >
              {property.status}
            </Badge>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              {property.name}
            </h1>
            <p className="mt-4 text-lg text-muted">{property.tagline}</p>
            <p className="mt-8 text-base leading-7 text-ink-soft">
              {property.description}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                href={`/reserve?event=${property.slug}`}
                size="lg"
                withArrow
              >
                Inquire about sponsorship
              </Button>
              <Button href="/digital" variant="secondary" size="lg">
                See other properties
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {property.stats && property.stats.length > 0 ? (
        <section className="py-20 sm:py-24">
          <Container size="wide">
            <SectionHeader
              eyebrow="The numbers"
              title="What sponsorship buys you, in measurable terms."
              description="These are tracked, sponsor-reportable metrics — not vanity reach."
            />
            <div className="mt-12">
              <StatBand stats={property.stats} />
            </div>
          </Container>
        </section>
      ) : null}

      <section className="py-20 sm:py-24">
        <Container size="wide">
          <div className="grid gap-10 rounded-3xl border border-subtle bg-faint p-8 sm:p-14 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Sponsorship
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
                How it works.
              </h2>
            </div>
            <div className="space-y-5">
              <p className="text-base leading-7 text-ink-soft">
                {property.sponsorshipNote}
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    Format: <span className="text-ink">{property.format}</span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    Status: <span className="text-ink">{property.status}</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CTABanner
        title={`Lock in ${property.name}.`}
        description="Sponsorship inventory is limited and the audience overlap with our conference attendees is high. Carson responds within 24 hours."
        primaryLabel="Reserve sponsorship"
        primaryHref={`/reserve?event=${property.slug}`}
        secondaryHref="/digital"
        secondaryLabel="See other properties"
      />
    </>
  );
}
