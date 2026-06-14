"use client";

import { useState, useTransition, type ChangeEvent } from "react";
import { buildAuthPayload, createEmptyAuthForm, validateAuthForm } from "@/lib/auth";
import type { AuthFormValues, AuthMode } from "@/types/auth";

type UseAuthFormOptions = {
  mode: AuthMode;
};

export function useAuthForm({ mode }: UseAuthFormOptions) {
  const [form, setForm] = useState<AuthFormValues>(createEmptyAuthForm());
  const [errors, setErrors] = useState<Partial<Record<keyof AuthFormValues, string>>>(
    {},
  );
  const [isSubmitting, startTransition] = useTransition();

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit() {
    return new Promise<ReturnType<typeof buildAuthPayload> | null>((resolve) => {
      startTransition(() => {
        const validationErrors = validateAuthForm(form, mode);

        if (Object.keys(validationErrors).length > 0) {
          setErrors(validationErrors);
          resolve(null);
          return;
        }

        resolve(buildAuthPayload(form));
      });
    });
  }

  return {
    form,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
  };
}
