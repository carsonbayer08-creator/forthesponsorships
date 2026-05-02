import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ConferenceCard } from "@/components/ConferenceCard";
import { CTABanner } from "@/components/CTABanner";
import { conferences } from "@/lib/data/conferences";

export const metadata: Metadata = {
  title: "Conferences",
  description:
    "Five flagship plaintiff law conferences in 2026 — from Grow or Die in Las Vegas to RevCon at the Perelman PAC in NYC.",
};

export default function ConferencesPage() {
  return (
    <>
      <section className="border-b border-subtle py-20 sm:py-28">
        <Container size="wide">
          <SectionHeader
            eyebrow="Conferences"
            title="Five flagship events. Strict sponsor caps. Premier rooms."
            description="Each event is built around a curated audience of plaintiff law decision-makers. Sponsorship inventory is intentionally limited — premier tiers sell out months in advance."
          />
        </Container>
      </section>
      <section className="py-16 sm:py-20">
        <Container size="wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {conferences.map((c) => (
              <ConferenceCard key={c.slug} conference={c} />
            ))}
          </div>
        </Container>
      </section>
      <CTABanner
        title="Not sure which event fits?"
        description="Carson can walk you through audience mix, sponsor inventory, and tier-by-tier ROI in a 20-minute call."
        primaryLabel="Talk to Carson"
        secondaryHref="/why-this-audience"
        secondaryLabel="See the audience"
      />
    </>
  );
}
