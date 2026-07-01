import type { ReactNode } from "react";
import { StayerraLogo } from "@/components/brand/stayerra-logo";
import { ListingShowcase } from "@/components/marketing/listing-showcase";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between py-4">
          <StayerraLogo showTagline />
          <ThemeToggle />
        </header>
        <main className="grid flex-1 items-center gap-10 pb-8 pt-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <section className="hidden lg:block">
            <div className="mx-auto max-w-xl space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-brand/80">
                Welcome back in
              </p>
              <h1 className="font-display text-5xl font-semibold leading-tight text-app">
                The same quiet, polished experience from the landing page follows
                your sign in flow too.
              </h1>
              <p className="max-w-lg text-lg leading-8 text-muted">
                Browse, shortlist, and manage your stay journey without losing the
                clean feel of the original concept.
              </p>
              <ListingShowcase compact ctaHref="/" ctaLabel="View home" />
            </div>
          </section>
          <section>{children}</section>
        </main>
      </div>
    </div>
  );
}
