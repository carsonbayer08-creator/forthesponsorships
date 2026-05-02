import { cn } from "@/lib/utils";
import type { EventStatus, TierAvailability } from "@/types";

const tone = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  neutral: "bg-faint text-muted",
  ink: "bg-ink text-paper",
};

export function StatusBadge({ status }: { status: EventStatus }) {
  const t =
    status === "On Sale"
      ? tone.success
      : status === "Limited Availability"
        ? tone.warning
        : tone.neutral;
  return <Badge className={t}>{status}</Badge>;
}

export function TierBadge({ status }: { status: TierAvailability }) {
  const t =
    status === "Available"
      ? tone.success
      : status === "Limited"
        ? tone.warning
        : status === "Sold Out"
          ? tone.neutral
          : "bg-accent-soft text-accent";
  return <Badge className={t}>{status}</Badge>;
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide",
        className,
      )}
    >
      {children}
    </span>
  );
}
