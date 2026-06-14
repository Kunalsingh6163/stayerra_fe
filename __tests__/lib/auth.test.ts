import { buildAuthPayload, createEmptyAuthForm, validateAuthForm } from "@/lib/auth";

describe("auth helpers", () => {
  it("normalizes submitted auth data", () => {
    const payload = buildAuthPayload({
      name: " Aman Singh ",
      city: " Bengaluru ",
      email: " TEST@Example.COM ",
      password: " secret123 ",
    });

    expect(payload).toEqual({
      name: "Aman Singh",
      city: "Bengaluru",
      email: "test@example.com",
      password: "secret123",
    });
  });

  it("validates signup-only required fields", () => {
    const form = createEmptyAuthForm();
    const errors = validateAuthForm(form, "signup");

    expect(errors.name).toBeDefined();
    expect(errors.city).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.password).toBeDefined();
  });
});
