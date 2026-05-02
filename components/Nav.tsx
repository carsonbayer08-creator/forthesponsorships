"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";

const links = [
  { href: "/conferences", label: "Conferences" },
  { href: "/networking", label: "Networking" },
  { href: "/digital", label: "Digital" },
  { href: "/why-this-audience", label: "Why this audience" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-subtle bg-paper/80 backdrop-blur supports-[backdrop-filter]:bg-paper/70">
      <Container size="wide">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight"
            onClick={() => setOpen(false)}
          >
            <span className="size-2.5 rounded-full bg-ink" aria-hidden />
            forthesponsorships
          </Link>
          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button href="/reserve" size="md" withArrow>
              Reserve
            </Button>
          </div>
          <button
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-faint md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {open ? (
          <div className="border-t border-subtle py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-sm text-ink hover:bg-faint"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-2">
                <Button
                  href="/reserve"
                  size="md"
                  className="w-full"
                  withArrow
                >
                  Reserve
                </Button>
              </div>
            </nav>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
