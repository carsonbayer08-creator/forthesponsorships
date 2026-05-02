import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About",
  description:
    "Carson Bayer leads sponsorship sales at Morgan & Morgan and is President of The League. Reach out directly to talk through your goals.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-subtle py-20 sm:py-28">
        <Container size="wide">
          <SectionHeader
            eyebrow="About"
            title="A direct line, not a sales funnel."
            description="forthesponsorships is run personally by Carson Bayer. Every reservation, every tier question, every introduction comes through him — there is no rep behind the rep."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="narrow">
          <div className="rounded-3xl border border-subtle bg-paper p-8 sm:p-12">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Carson Bayer
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
              Sponsorship lead, Morgan &amp; Morgan · President, The League.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-7 text-ink-soft">
              {/* TODO: Carson — replace with your real bio. Below is a draft in your voice. */}
              <p>
                Carson runs strategic partnerships for Morgan &amp; Morgan and
                serves as President of The League — the network connecting
                growth-minded plaintiff firms to the vendors and operators they
                actually want in the room.
              </p>
              <p>
                His job is simple: pair legal service providers with the
                attorneys, firm owners, and operators who decide where their
                budget goes. The events on this site are the formats he&rsquo;s
                spent the last several years building, refining, and selling out.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-subtle bg-faint p-7">
              <h3 className="text-base font-semibold text-ink">The League</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                The League is a curated network of plaintiff law firms focused
                on operational excellence and shared growth. It&rsquo;s where
                vendors get vetted and where partnerships compound across multiple
                firms at once.
              </p>
            </div>
            <div className="rounded-2xl border border-subtle bg-faint p-7">
              <h3 className="text-base font-semibold text-ink">
                M&amp;M Strategic Partnerships
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                The Strategic Partnerships arm of Morgan &amp; Morgan curates,
                produces, and underwrites every event and digital property on
                this site. Sponsors plug into the largest injury firm in
                America&rsquo;s reach.
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-subtle bg-paper p-7">
            <h3 className="text-base font-semibold text-ink">Get in touch</h3>
            <p className="mt-2 text-sm text-muted">
              Direct email or the reserve form — both reach Carson.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                href="mailto:carson@forthesponsorships.com"
                variant="secondary"
                size="md"
              >
                <Mail className="size-4" />
                carson@forthesponsorships.com
              </Button>
              <Button href="/reserve" size="md" withArrow>
                Reserve a tier
              </Button>
            </div>
            <p className="mt-6 text-xs text-muted">
              {/* TODO: Carson — drop your Calendly link here once you have one ready. */}
              Calendly link coming soon.
            </p>
          </div>
        </Container>
      </section>

      <CTABanner
        title="Want to see the calendar in one place?"
        description="Browse every conference, networking event, and digital property on a single page."
        primaryLabel="Browse opportunities"
        primaryHref="/conferences"
        secondaryHref="/why-this-audience"
        secondaryLabel="Why this audience"
      />
    </>
  );
}
