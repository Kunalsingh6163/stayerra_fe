import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ListingShowcaseProps = {
  className?: string;
  ctaHref?: string;
  ctaLabel?: string;
  compact?: boolean;
};

const details = [
  "Move in within 24 hours",
  "Fully verified listings",
  "Support across 18 cities",
];

export function ListingShowcase({
  className,
  ctaHref = "/signup",
  ctaLabel = "Next",
  compact = false,
}: ListingShowcaseProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[25rem] rounded-[2.5rem] border border-[#edf1f6] bg-white p-4 shadow-[0_28px_90px_rgba(18,34,59,0.12)] sm:p-5",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[2rem]">
        <Image
          src="/images/landing-room.jpg"
          alt="Bright room with a red chair and window light"
          width={1200}
          height={900}
          priority
          className={cn(
            "h-auto w-full object-cover",
            compact ? "aspect-[5/5.8]" : "aspect-[5/5.7]",
          )}
        />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="h-1.5 w-7 rounded-full bg-accent" />
        <span className="h-1.5 w-2 rounded-full bg-[#d4ddeb]" />
      </div>

      <div className="mt-5 space-y-3 px-1">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand/75">
            Featured stay
          </p>
          <h2 className="font-display text-[1.65rem] font-semibold leading-tight text-app">
            Discover Verified PGs & Hostels
          </h2>
          <p className="text-sm leading-6 text-muted">
            Local stays with flexible move-ins, budget-friendly rates, and
            spaces that feel settled from day one.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {details.map((detail) => (
            <span
              key={detail}
              className="rounded-full border border-[#edf1f6] px-3 py-1 text-xs font-medium text-muted"
            >
              {detail}
            </span>
          ))}
        </div>

        <Button
          asChild
          href={ctaHref}
          fullWidth
          className="mt-2 rounded-2xl bg-accent text-[#14213d] hover:bg-[#f0b800] focus-visible:outline-accent"
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
