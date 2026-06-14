# Project Workflow

## Runtime workflow

### 1. App boot

- `app/layout.tsx` renders the root document.
- `ThemeProvider` reads the persisted theme and applies `data-theme` on the document element.
- Global CSS tokens in `app/globals.css` style the entire app.

### 2. Entry route

- `app/page.tsx` redirects users from `/` to `/login`.

### 3. Auth page rendering

- `app/(auth)/layout.tsx` provides the shared auth shell.
- Login and signup pages each render the same `AuthForm` with a different mode.
- The SVG sticker lives in `public/` and is rendered by the shared auth UI.

### 4. Form workflow

- `useAuthForm` stores the current form state in React state.
- `handleChange` updates fields and clears per-field errors.
- `handleSubmit` validates the form through `lib/auth.ts`.
- `buildAuthPayload` trims strings and normalizes email casing.
- Successful submissions create a mock session in `stores/auth-store.ts`.

### 5. Dashboard workflow

- After a valid auth submit, the router pushes to `/dashboard`.
- `DashboardOverview` reads the persisted session from Zustand.
- `useHydrated` prevents mismatches before client persistence is ready.
- Logout clears the session and routes the user back to `/login`.

### 6. Theme workflow

- `ThemeToggle` flips theme state in `stores/theme-store.ts`.
- Zustand persistence stores the selected mode.
- `ThemeProvider` reflects that state on the root HTML element.

## Developer workflow

### Start local development

```bash
npm run dev
```

### Run linting

```bash
npm run lint
```

### Run tests

```bash
npm run test
```

## Recommended feature workflow

1. Add or update shared types in `types/`.
2. Put pure transformation and validation logic in `lib/`.
3. Create or extend state in `stores/` if persistence is needed.
4. Build reusable UI in `components/`.
5. Connect feature routes inside `app/`.
6. Add tests in `__tests__/` for any non-trivial logic.

## Example for future booking modules

If you add property search:

1. Create types for filters and listing cards.
2. Add filter helpers or mapping utilities in `lib/`.
3. Add a listing store only if client persistence is needed.
4. Build search bar, filter chips, and card components.
5. Add routes such as `/search` or `/properties/[id]`.
6. Test helper functions and critical component behavior.
