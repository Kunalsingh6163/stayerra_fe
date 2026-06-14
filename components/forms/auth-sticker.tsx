import Image from "next/image";
import { cn } from "@/lib/utils";

type AuthStickerProps = {
  compact?: boolean;
  className?: string;
};

export function AuthSticker({
  className,
  compact = false,
}: AuthStickerProps) {
  return (
    <div
      className={cn(
        "rounded-[2rem] border border-border/70 bg-panel/80 p-4 shadow-soft backdrop-blur",
        compact ? "mx-auto max-w-sm" : "max-w-xl p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
            Stay ready
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Curated spaces for PG, hostel, room, and flat bookings.
          </p>
        </div>
        <span className="rounded-full bg-accent/12 px-3 py-1 text-xs font-semibold text-accent">
          SVG sticker
        </span>
      </div>
      <Image
        src="/stickers/stayerra-auth-sticker.svg"
        alt="Illustration of a hostel and room booking stay sticker"
        width={640}
        height={520}
        priority
        className={cn(
          "mt-4 h-auto w-full",
          compact ? "max-h-48 object-contain" : "max-h-[22rem] object-contain",
        )}
      />
    </div>
  );
}
