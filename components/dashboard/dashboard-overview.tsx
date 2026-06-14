"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { useAuthStore } from "@/stores/auth-store";

const propertyStats = [
  { label: "Rooms ready", value: "48" },
  { label: "PG leads", value: "16" },
  { label: "Hostel beds", value: "132" },
  { label: "Flat requests", value: "09" },
];

export function DashboardOverview() {
  const hydrated = useHydrated();
  const session = useAuthStore((state) => state.session);

  const name = session?.name?.trim() || "Partner";
  const email = session?.email || "demo@stayerra.com";
  const city = session?.city || "Your city";

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-[2rem] border border-border/70 bg-panel p-6 shadow-soft lg:grid-cols-[1.25fr_0.75fr] lg:p-8">
        <div className="space-y-4">
          <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-sm font-medium text-brand">
            Dashboard
          </span>
          <div className="space-y-3">
            <h1 className="font-display text-4xl font-semibold text-app">
              {hydrated ? `Welcome, ${name}` : "Welcome to Stayerra"}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted">
              This starter dashboard is ready for your booking flows. You can
              add listing management, property filters, availability, favorites,
              and payment journeys on top of this structure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button>Manage listings</Button>
            <Button variant="secondary">View bookings</Button>
          </div>
        </div>
        <div className="rounded-[1.75rem] border border-border/60 bg-panel-strong p-5">
          <p className="text-sm text-muted">Current session</p>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted">
                Email
              </dt>
              <dd className="mt-1 text-base font-medium text-app">{email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted">
                Account type
              </dt>
              <dd className="mt-1 text-base font-medium capitalize text-app">
                {session?.mode ?? "guest"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted">
                Preferred city
              </dt>
              <dd className="mt-1 text-base font-medium text-app">{city}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {propertyStats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.75rem] border border-border/70 bg-panel p-5 shadow-soft"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-4 font-display text-4xl font-semibold text-app">
              {stat.value}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-border/70 bg-panel p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">
            Next steps
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-app">
            Expand this into a full booking workspace
          </h2>
          <p className="mt-3 text-muted">
            Suggested modules: property onboarding, search and filter,
            favorites, application flow, booking calendar, and payments.
          </p>
        </article>
        <article className="rounded-[1.75rem] border border-border/70 bg-panel p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">
            Auth flow
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-app">
            Try the starter pages again
          </h2>
          <p className="mt-3 text-muted">
            The login and signup forms currently log the submitted data to the
            browser console, save a mock session in Zustand, and route here.
          </p>
          <div className="mt-5 flex gap-3">
            <Link href="/login">
              <Button variant="secondary">Login page</Button>
            </Link>
            <Link href="/signup">
              <Button variant="secondary">Signup page</Button>
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
