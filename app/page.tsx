import Link from "next/link";
import { StayerraLogo } from "@/components/brand/stayerra-logo";
import { ListingShowcase } from "@/components/marketing/listing-showcase";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-4 py-4">
          <StayerraLogo showTagline />
          <div className="flex items-center gap-3">
            <Button asChild href="/login" variant="ghost" className="shadow-none">
              Log in
            </Button>
            <Button
              asChild
              href="/signup"
              className="bg-app text-white hover:bg-[#0f1c32]"
            >
              Create account
            </Button>
            <ThemeToggle />
          </div>
        </header>

        <main className="grid flex-1 items-center gap-12 pb-10 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <section className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-brand/80">
              Polish home experience
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] text-app sm:text-6xl">
              Find a place that already feels easy to say yes to.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Stayerra helps renters discover verified PGs, hostels, and private
              rooms through a calm, mobile-first experience inspired by the Figma
              concept you shared.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                href="/signup"
                className="bg-accent text-[#14213d] hover:bg-[#f0b800] focus-visible:outline-accent"
              >
                Start exploring
              </Button>
              <Button asChild href="/login" variant="secondary">
                Sign in
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.75rem] border border-border bg-panel px-5 py-5">
                <p className="text-sm text-muted">Verified stays</p>
                <p className="mt-2 font-display text-3xl font-semibold">280+</p>
              </div>
              <div className="rounded-[1.75rem] border border-border bg-panel px-5 py-5">
                <p className="text-sm text-muted">Cities covered</p>
                <p className="mt-2 font-display text-3xl font-semibold">18</p>
              </div>
              <div className="rounded-[1.75rem] border border-border bg-panel px-5 py-5">
                <p className="text-sm text-muted">Fast move-ins</p>
                <p className="mt-2 font-display text-3xl font-semibold">24h</p>
              </div>
            </div>

            <p className="mt-8 text-sm text-muted">
              Looking for host dashboards later? The existing
              <Link href="/dashboard" className="mx-1 font-semibold text-brand">
                dashboard foundation
              </Link>
              is still in place for phase two.
            </p>
          </section>

          <section className="flex justify-center lg:justify-end">
            <ListingShowcase />
          </section>
        </main>
      </div>
    </div>
  );
}
