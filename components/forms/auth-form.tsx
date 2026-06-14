"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthSticker } from "@/components/forms/auth-sticker";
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
    description: "Sign in to continue managing listings and booking requests.",
    cta: "Log in",
    altText: "New to Stayerra?",
    altLink: "/signup",
    altLabel: "Create an account",
  },
  signup: {
    title: "Create your account",
    description:
      "Start with a simple owner or renter account and build from there.",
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
    <div className="mx-auto w-full max-w-xl rounded-4xl border border-border/70 bg-panel p-6 shadow-soft backdrop-blur sm:p-8">
      <div className="mb-6 lg:hidden">
        <AuthSticker compact />
      </div>

      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.24em] text-brand">
          Stayerra access
        </p>
        <h2 className="font-display text-3xl font-semibold text-app">
          {content.title}
        </h2>
        <p className="text-muted">{content.description}</p>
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

      <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-border/60 bg-panel-strong px-4 py-4 text-sm">
        <p className="text-muted">{content.altText}</p>
        <Link href={content.altLink} className="font-semibold text-brand">
          {content.altLabel}
        </Link>
      </div>
    </div>
  );
}
