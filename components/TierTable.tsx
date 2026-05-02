import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Conference, SponsorshipTier } from "@/types";
import { tierStatus, tierRemaining } from "@/types";
import { formatPrice } from "@/lib/utils";
import { TierBadge } from "./Badge";

export function TierTable({ conference }: { conference: Conference }) {
  if (!conference.tiers || conference.tiers.length === 0) {
    return (
      <div className="rounded-2xl border border-subtle bg-faint p-8 text-center">
        <p className="text-sm text-muted">
          Tier pricing for {conference.name} is being finalized. Reach out for
          early-access details and first right of refusal.
        </p>
        <div className="mt-6">
          <Link
            href={`/reserve?event=${conference.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
          >
            Inquire about pricing
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-subtle">
      <table className="w-full text-left">
        <thead className="hidden bg-faint text-xs uppercase tracking-wider text-muted sm:table-header-group">
          <tr>
            <th className="px-6 py-4 font-medium">Tier</th>
            <th className="px-6 py-4 font-medium">Price</th>
            <th className="px-6 py-4 font-medium">Inventory</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4" />
          </tr>
        </thead>
        <tbody className="divide-y divide-subtle bg-paper">
          {conference.tiers.map((tier) => (
            <TierRow
              key={tier.name}
              tier={tier}
              eventSlug={conference.slug}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TierRow({
  tier,
  eventSlug,
}: {
  tier: SponsorshipTier;
  eventSlug: string;
}) {
  const status = tierStatus(tier);
  const remaining = tierRemaining(tier);
  const inventoryLabel =
    tier.available === null
      ? "On request"
      : remaining === 0
        ? `0 / ${tier.available} remaining`
        : `${remaining} / ${tier.available} remaining`;
  const isSoldOut = status === "Sold Out";
  return (
    <tr className="block sm:table-row">
      <td className="block px-6 pb-2 pt-6 sm:table-cell sm:py-5 sm:align-middle">
        <p className="text-base font-semibold text-ink sm:text-lg">
          {tier.name}
        </p>
      </td>
      <td className="block px-6 py-1 sm:table-cell sm:py-5 sm:align-middle">
        <p className="text-base font-medium text-ink sm:text-lg">
          {formatPrice(tier.price)}
        </p>
      </td>
      <td className="block px-6 py-1 sm:table-cell sm:py-5 sm:align-middle">
        <p className="text-sm text-muted">{inventoryLabel}</p>
      </td>
      <td className="block px-6 py-1 sm:table-cell sm:py-5 sm:align-middle">
        <TierBadge status={status} />
      </td>
      <td className="block px-6 pb-6 pt-3 sm:table-cell sm:py-5 sm:pr-6 sm:text-right">
        {isSoldOut ? (
          <span className="inline-flex items-center text-sm font-medium text-muted">
            Join waitlist&nbsp;
            <Link
              href={`/reserve?event=${eventSlug}&tier=${encodeURIComponent(tier.name)}&waitlist=1`}
              className="text-ink underline-offset-4 hover:underline"
            >
              here
            </Link>
          </span>
        ) : (
          <Link
            href={`/reserve?event=${eventSlug}&tier=${encodeURIComponent(tier.name)}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            Reserve this tier
            <ArrowRight className="size-4" />
          </Link>
        )}
      </td>
    </tr>
  );
}
