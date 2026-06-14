import type { ReactNode } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { DashboardHeaderActions } from "@/components/dashboard/dashboard-header-actions";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-app">
      <header className="border-b border-border/70 bg-panel/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="space-y-1">
            <Link href="/dashboard" className="font-display text-2xl font-semibold text-app">
              Stayerra
            </Link>
            <p className="text-sm text-muted">
              Booking operations workspace for rooms, PGs, hostels, and flats
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <DashboardHeaderActions />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
