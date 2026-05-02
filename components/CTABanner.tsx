import { Button } from "./Button";
import { Container } from "./Container";

export function CTABanner({
  title,
  description,
  primaryHref = "/reserve",
  primaryLabel = "Reserve a tier",
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-7 text-paper/70">
                {description}
              </p>
            ) : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={primaryHref}
                variant="primary"
                size="lg"
                className="bg-paper text-ink hover:bg-paper/90"
                withArrow
              >
                {primaryLabel}
              </Button>
              {secondaryHref ? (
                <Button
                  href={secondaryHref}
                  variant="ghost"
                  size="lg"
                  className="text-paper hover:bg-paper/10"
                >
                  {secondaryLabel ?? "Learn more"}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
