import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MonitorPlay, Rss, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Badge } from "@/components/Badge";
import { CTABanner } from "@/components/CTABanner";
import { digitalProperties } from "@/lib/data/digital";

export const metadata: Metadata = {
  title: "Digital",
  description:
    "Four owned digital properties: The Million Dollar Breakdown, Morganology, The Art of Outsmarting webinar, and the RECESS newsletter.",
};

const iconBySlug: Record<string, typeof MonitorPlay> = {
  "million-dollar-breakdown": MonitorPlay,
  morganology: Sparkles,
  "the-art-of-outsmarting-webinar": Rss,
  "recess-newsletter": Mail,
};

export default function DigitalPage() {
  return (
    <>
      <section className="border-b border-subtle py-20 sm:py-28">
        <Container size="wide">
          <SectionHeader
            eyebrow="Digital"
            title="Four owned properties. One audience."
            description="Direct distribution into the inbox, the feed, and the streaming window of 55,000 plaintiff attorneys — without renting third-party media."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="wide">
          <div className="grid gap-6 sm:grid-cols-2">
            {digitalProperties.map((p) => {
              const Icon = iconBySlug[p.slug] ?? MonitorPlay;
              return (
                <Link
                  key={p.slug}
                  href={`/digital/${p.slug}`}
                  className="group flex flex-col rounded-2xl border border-subtle bg-paper p-8 transition-all hover:border-ink hover:shadow-[0_1px_2px_rgba(11,18,32,0.04),0_8px_24px_rgba(11,18,32,0.06)]"
                >
                  <div className="flex items-start justify-between">
                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-faint text-ink">
                      <Icon className="size-5" />
                    </div>
                    <Badge
                      className={
                        p.status === "Active"
                          ? "bg-success-soft text-success"
                          : "bg-accent-soft text-accent"
                      }
                    >
                      {p.status}
                    </Badge>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {p.tagline}
                  </p>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted">
                    {p.format}
                  </p>
                  {p.stats && p.stats.length > 0 ? (
                    <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-subtle pt-6">
                      {p.stats.slice(0, 4).map((s) => (
                        <div key={s.label}>
                          <dt className="text-xs text-muted">{s.label}</dt>
                          <dd className="mt-0.5 text-base font-semibold text-ink">
                            {s.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                    View details
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <CTABanner
        title="Bundle digital with a conference."
        description="Title sponsors of digital properties get first right of refusal on conference tiers. Ask Carson about the package rate."
        primaryLabel="Talk to Carson"
        secondaryHref="/conferences"
        secondaryLabel="See conferences"
      />
    </>
  );
}
