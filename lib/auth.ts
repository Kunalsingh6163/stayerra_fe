import type { AuthFormValues, AuthMode } from "@/types/auth";

export function createEmptyAuthForm(): AuthFormValues {
  return {
    name: "",
    city: "",
    email: "",
    password: "",
  };
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function buildAuthPayload(form: AuthFormValues) {
  return {
    name: form.name.trim(),
    city: form.city.trim(),
    email: normalizeEmail(form.email),
    password: form.password.trim(),
  };
}

export function validateAuthForm(form: AuthFormValues, mode: AuthMode) {
  const errors: Partial<Record<keyof AuthFormValues, string>> = {};
  const normalized = buildAuthPayload(form);

  if (mode === "signup" && normalized.name.length < 2) {
    errors.name = "Enter your full name.";
  }

  if (mode === "signup" && normalized.city.length < 2) {
    errors.city = "Enter a preferred city.";
  }

  if (!normalized.email || !normalized.email.includes("@")) {
    errors.email = "Enter a valid email address.";
  }

  if (normalized.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}
