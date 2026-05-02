import { cn } from "@/lib/utils";

export type Stat = { value: string; label: string };

export function StatBand({
  stats,
  className,
  variant = "default",
}: {
  stats: Stat[];
  className?: string;
  variant?: "default" | "dark";
}) {
  return (
    <dl
      className={cn(
        "grid gap-px overflow-hidden rounded-2xl border",
        variant === "dark"
          ? "border-ink-soft bg-ink-soft"
          : "border-subtle bg-subtle",
        stats.length === 2 && "sm:grid-cols-2",
        stats.length === 3 && "sm:grid-cols-3",
        stats.length === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        stats.length >= 5 && "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className={cn(
            "px-6 py-8",
            variant === "dark" ? "bg-ink text-paper" : "bg-paper",
          )}
        >
          <dt
            className={cn(
              "text-xs font-medium uppercase tracking-wider",
              variant === "dark" ? "text-paper/60" : "text-muted",
            )}
          >
            {s.label}
          </dt>
          <dd
            className={cn(
              "mt-2 text-3xl font-semibold tracking-tight sm:text-4xl",
              variant === "dark" ? "text-paper" : "text-ink",
            )}
          >
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
