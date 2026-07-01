import Link from "next/link";
import { cn } from "@/lib/utils";

type StayerraLogoProps = {
  className?: string;
  href?: string;
  showTagline?: boolean;
};

export function StayerraLogo({
  className,
  href = "/",
  showTagline = false,
}: StayerraLogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-3 text-app", className)}
    >
      <span className="grid h-10 w-10 grid-cols-2 gap-1 rounded-2xl bg-[#f4f7ff] p-2 shadow-[0_12px_30px_rgba(18,34,59,0.08)]">
        <span className="rounded-md bg-brand" />
        <span className="rounded-md bg-accent" />
        <span className="col-span-2 rounded-md bg-[#123a8f]" />
      </span>
      <span>
        <span className="block font-display text-lg font-semibold tracking-tight">
          Stayerra
        </span>
        {showTagline ? (
          <span className="block text-sm text-muted">
            Verified city stays, made simple
          </span>
        ) : null}
      </span>
    </Link>
  );
}
