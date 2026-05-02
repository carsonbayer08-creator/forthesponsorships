import Link from "next/link";
import { Container } from "./Container";

const groups = [
  {
    title: "Opportunities",
    links: [
      { href: "/conferences", label: "Conferences" },
      { href: "/networking", label: "Networking" },
      { href: "/digital", label: "Digital" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/why-this-audience", label: "Why this audience" },
      { href: "/about", label: "About Carson" },
      { href: "/reserve", label: "Reserve" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-subtle bg-faint">
      <Container size="wide" className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-base font-semibold tracking-tight"
            >
              <span className="size-2.5 rounded-full bg-ink" aria-hidden />
              forthesponsorships
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted">
              The strategic partnerships arm of Morgan &amp; Morgan and The
              League. Curated sponsorships across conferences, networking, and
              digital — built for vendors who want real access to plaintiff law
              decision-makers.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="text-sm font-semibold text-ink">{g.title}</h3>
              <ul className="mt-4 space-y-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-subtle pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} forthesponsorships. All rights
            reserved.
          </p>
          <p>
            Built for vendors who&rsquo;d rather skip the PDF deck. Reach Carson at{" "}
            <a
              href="mailto:carson@forthesponsorships.com"
              className="underline-offset-4 hover:text-ink hover:underline"
            >
              carson@forthesponsorships.com
            </a>
            .
          </p>
        </div>
      </Container>
    </footer>
  );
}
