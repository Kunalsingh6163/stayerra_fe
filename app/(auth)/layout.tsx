import type { ReactNode } from "react";
import Link from "next/link";
import { AuthSticker } from "@/components/forms/auth-sticker";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.20),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.18),_transparent_30%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between py-4">
          <Link href="/login" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-lg font-semibold text-white shadow-soft">
              S
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-app">
                Stayerra
              </p>
              <p className="text-sm text-muted">Smarter stays for modern renters</p>
            </div>
          </Link>
          <ThemeToggle />
        </header>
        <main className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <section className="hidden lg:block">
            <div className="max-w-xl space-y-6">
              <span className="inline-flex rounded-full border border-border/70 bg-panel/70 px-4 py-2 text-sm text-muted backdrop-blur">
                Booking-ready foundation
              </span>
              <div className="space-y-4">
                <h1 className="font-display text-5xl font-semibold leading-tight text-app">
                  Discover trusted rooms, PGs, hostels, and flats in one calm
                  experience.
                </h1>
                <p className="max-w-lg text-lg leading-8 text-muted">
                  Build your rental platform on a clean auth flow, global theme,
                  and dashboard foundation designed for city stays and longer
                  bookings.
                </p>
              </div>
              <AuthSticker />
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-border/60 bg-panel/80 p-5 shadow-soft backdrop-blur">
                  <p className="text-sm text-muted">Properties</p>
                  <p className="mt-3 font-display text-3xl font-semibold text-app">
                    280+
                  </p>
                </div>
                <div className="rounded-3xl border border-border/60 bg-panel/80 p-5 shadow-soft backdrop-blur">
                  <p className="text-sm text-muted">Cities</p>
                  <p className="mt-3 font-display text-3xl font-semibold text-app">
                    18
                  </p>
                </div>
                <div className="rounded-3xl border border-border/60 bg-panel/80 p-5 shadow-soft backdrop-blur">
                  <p className="text-sm text-muted">Move-ins</p>
                  <p className="mt-3 font-display text-3xl font-semibold text-app">
                    24h
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section>{children}</section>
        </main>
      </div>
    </div>
  );
}
