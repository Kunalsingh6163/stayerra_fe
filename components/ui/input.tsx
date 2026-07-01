import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ className, error, id, label, ...props }: InputProps) {
  return (
    <label htmlFor={id} className="block space-y-2">
      <span className="text-sm font-medium text-app">{label}</span>
      <input
        id={id}
        className={cn(
          "w-full rounded-[1.25rem] border border-[#dde5f0] bg-white px-4 py-3.5 text-app outline-none transition placeholder:text-muted/80 focus:border-brand focus:ring-4 focus:ring-brand/10",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
          className,
        )}
        {...props}
      />
      {error ? <span className="text-sm text-red-500">{error}</span> : null}
    </label>
  );
}
