"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ListingShowcase } from "@/components/marketing/listing-showcase";
import { useAuthForm } from "@/hooks/use-auth-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth-store";
import type { AuthMode } from "@/types/auth";

type AuthFormProps = {
  mode: AuthMode;
};

const copy = {
  login: {
    title: "Welcome back",
    description: "Sign in to continue discovering verified stays across your city.",
    cta: "Log in",
    altText: "New to Stayerra?",
    altLink: "/signup",
    altLabel: "Create an account",
  },
  signup: {
    title: "Create your account",
    description:
      "Save listings, track inquiries, and start your stay search in minutes.",
    cta: "Create account",
    altText: "Already have an account?",
    altLink: "/login",
    altLabel: "Log in",
  },
} as const;

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const { errors, form, handleChange, handleSubmit, isSubmitting } =
    useAuthForm({ mode });
  const content = copy[mode];

  async function onSubmit() {
    const payload = await handleSubmit();

    if (!payload) {
      return;
    }

    console.log(`[stayerra:${mode}]`, payload);
    setSession({
      email: payload.email,
      mode,
      name: payload.name,
      city: payload.city,
      isAuthenticated: true,
    });
    router.push("/dashboard");
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-[2.5rem] border border-[#edf1f6] bg-white p-6 shadow-[0_28px_90px_rgba(18,34,59,0.12)] sm:p-8">
      <div className="mb-8 lg:hidden">
        <ListingShowcase compact ctaHref="/" ctaLabel="View home" />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand/80">
          Stayerra access
        </p>
        <h2 className="font-display text-4xl font-semibold text-app">
          {content.title}
        </h2>
        <p className="max-w-md text-base leading-7 text-muted">
          {content.description}
        </p>
      </div>

      <form
        className="mt-8 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          void onSubmit();
        }}
      >
        {mode === "signup" ? (
          <>
            <Input
              id="name"
              label="Full name"
              name="name"
              placeholder="Aman Singh"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
            />
            <Input
              id="city"
              label="Preferred city"
              name="city"
              placeholder="Bengaluru"
              value={form.city}
              onChange={handleChange}
              error={errors.city}
            />
          </>
        ) : null}

        <Input
          id="email"
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Input
          id="password"
          label="Password"
          name="password"
          type="password"
          placeholder="Minimum 6 characters"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? "Please wait..." : content.cta}
        </Button>
      </form>

      <div className="mt-6 flex items-center justify-between gap-4 rounded-[1.5rem] border border-[#edf1f6] bg-[#fafbfd] px-4 py-4 text-sm">
        <p className="text-muted">{content.altText}</p>
        <Link href={content.altLink} className="font-semibold text-brand">
          {content.altLabel}
        </Link>
      </div>
    </div>
  );
}
