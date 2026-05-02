import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import type { Conference } from "@/types";
import { tierStatus } from "@/types";
import { formatPrice } from "@/lib/utils";
import { StatusBadge } from "./Badge";

function topAvailableTier(c: Conference) {
  if (!c.tiers || c.tiers.length === 0) return null;
  const ranked = [...c.tiers].sort((a, b) => b.price - a.price);
  return (
    ranked.find((t) => tierStatus(t) !== "Sold Out") ?? ranked[ranked.length - 1]
  );
}

export function ConferenceCard({ conference }: { conference: Conference }) {
  const top = topAvailableTier(conference);
  return (
    <Link
      href={`/conferences/${conference.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-subtle bg-paper p-7 transition-all hover:border-ink hover:shadow-[0_1px_2px_rgba(11,18,32,0.04),0_8px_24px_rgba(11,18,32,0.06)]"
    >
      <div className="flex items-start justify-between gap-4">
        <StatusBadge status={conference.status} />
        <ArrowUpRight className="size-5 text-muted transition-colors group-hover:text-ink" />
      </div>
      <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
        {conference.name}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">{conference.tagline}</p>
      <dl className="mt-6 space-y-2 text-sm">
        <div className="flex items-center gap-2 text-muted">
          <Calendar className="size-4" />
          <dt className="sr-only">Dates</dt>
          <dd>{conference.dates}</dd>
        </div>
        <div className="flex items-center gap-2 text-muted">
          <MapPin className="size-4" />
          <dt className="sr-only">Location</dt>
          <dd>{conference.location}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-6">
        <div className="border-t border-subtle pt-4 text-sm">
          {top ? (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">
                  Top tier available
                </p>
                <p className="mt-1 font-medium text-ink">{top.name}</p>
              </div>
              <p className="text-lg font-semibold text-ink">
                {formatPrice(top.price)}
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted">
              Sponsorship details available — inquire for pricing.
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
