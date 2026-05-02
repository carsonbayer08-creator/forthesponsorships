import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ReserveForm } from "@/components/ReserveForm";

export const metadata: Metadata = {
  title: "Reserve",
  description:
    "Reserve a sponsorship tier or get on the waitlist. Carson responds to inquiries within 24 hours.",
};

export default function ReservePage() {
  return (
    <>
      <section className="border-b border-subtle bg-faint py-16 sm:py-20">
        <Container size="wide">
          <SectionHeader
            eyebrow="Reserve"
            title="Tell us what you're after."
            description="Carson responds to every inquiry within 24 hours. Mention specific events, tiers, or attendees you'd like to meet — we'll build a recommendation around your goals."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container size="default">
          <Suspense fallback={<FormSkeleton />}>
            <ReserveForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

function FormSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-40 animate-pulse rounded-2xl bg-faint" />
      <div className="h-40 animate-pulse rounded-2xl bg-faint" />
      <div className="h-40 animate-pulse rounded-2xl bg-faint" />
    </div>
  );
}
