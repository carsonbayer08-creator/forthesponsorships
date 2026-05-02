import type { Metadata } from "next";
import { CheckCircle2, Sparkles, Sunset } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { CTABanner } from "@/components/CTABanner";
import { networkingProducts } from "@/lib/data/networking";

export const metadata: Metadata = {
  title: "Networking",
  description:
    "Sunset Socials and All Star Nights — after-hours networking and invite-only suite experiences for legal service vendors.",
};

const iconBySlug: Record<string, typeof Sparkles> = {
  "sunset-socials": Sunset,
  "all-star-nights": Sparkles,
};

export default function NetworkingPage() {
  return (
    <>
      <section className="border-b border-subtle py-20 sm:py-28">
        <Container size="wide">
          <SectionHeader
            eyebrow="Networking"
            title="The conversations conferences can't manufacture."
            description="Two formats designed for sponsors who want fewer, better introductions — not a busy expo floor. Each is built around a curated guest list and a strict sponsor cap."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="wide">
          <div className="grid gap-6 lg:grid-cols-2">
            {networkingProducts.map((product) => {
              const Icon = iconBySlug[product.slug] ?? Sparkles;
              return (
                <article
                  key={product.slug}
                  className="flex flex-col rounded-2xl border border-subtle bg-paper p-8 sm:p-10"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-faint text-ink">
                    <Icon className="size-5" />
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-base text-muted">{product.tagline}</p>

                  <dl className="mt-8 space-y-5 border-t border-subtle pt-6 text-sm">
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                        Format
                      </dt>
                      <dd className="mt-1.5 text-ink">{product.format}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                        Audience
                      </dt>
                      <dd className="mt-1.5 text-ink">{product.audience}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted">
                        Sponsorship
                      </dt>
                      <dd className="mt-1.5 text-ink">{product.sponsorship}</dd>
                    </div>
                  </dl>

                  <ul className="mt-8 space-y-3 border-t border-subtle pt-6">
                    {product.highlights.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10">
                    <Button
                      href={`/reserve?event=${product.slug}`}
                      variant="primary"
                      size="md"
                      withArrow
                    >
                      Inquire about {product.name}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <CTABanner
        title="Want a private suite for your team?"
        description="Suite rentals across MLB, NBA, and NHL are booking now for the 2026 season. Two sponsors maximum per night."
        primaryLabel="Reserve a suite"
        primaryHref="/reserve?event=all-star-nights"
        secondaryHref="/conferences"
        secondaryLabel="See conferences"
      />
    </>
  );
}
