# Project Structure

## Top-level folders

### `app/`

Next.js App Router entry point.

- `app/layout.tsx`: Global HTML shell, metadata, theme provider mount, and global CSS import.
- `app/page.tsx`: Redirects the root route to `/login`.
- `app/globals.css`: Theme tokens, color system, typography, and shared global styles.
- `app/(auth)/`: Auth route group that does not appear in the URL path.
- `app/(app)/`: Main application route group for post-login screens.

### `components/`

Reusable React UI and feature components.

- `components/forms/`: Auth form UI and sticker presentation.
- `components/ui/`: Base input and button primitives.
- `components/dashboard/`: Dashboard-specific sections and actions.
- `components/providers/`: App-wide client providers such as theme setup.
- `components/theme-toggle.tsx`: Theme switcher used in layouts.

### `hooks/`

Custom React hooks.

- `use-auth-form.ts`: Manages auth form state, validation, and async submission transition.
- `use-hydrated.ts`: Detects client hydration so persisted state is displayed safely.

### `lib/`

Pure helper logic.

- `auth.ts`: Creates initial auth state, normalizes values, builds payloads, and validates forms.
- `utils.ts`: Shared helper for combining class names.

### `stores/`

Persisted Zustand stores.

- `auth-store.ts`: Saves and clears the mock user session.
- `theme-store.ts`: Saves and toggles light/dark theme preference.

### `types/`

Shared TypeScript definitions.

- `auth.ts`: Auth mode and form value types.

### `public/`

Static assets served from the site root.

- `stickers/stayerra-auth-sticker.svg`: SVG sticker used on login and signup experiences.

### `__tests__/`

Unit tests for helper logic.

- `lib/auth.test.ts`: Verifies auth normalization and validation.
- `lib/utils.test.ts`: Verifies class name joining helper.

## Route-level file map

### Auth experience

- `app/(auth)/layout.tsx`: Shared marketing shell around login and signup.
- `app/(auth)/login/page.tsx`: Login route.
- `app/(auth)/signup/page.tsx`: Signup route.
- `components/forms/auth-form.tsx`: Shared form used by both auth routes.

### Dashboard experience

- `app/(app)/layout.tsx`: Shared dashboard chrome.
- `app/(app)/dashboard/page.tsx`: Dashboard entry page.
- `components/dashboard/dashboard-overview.tsx`: Main dashboard content.
- `components/dashboard/dashboard-header-actions.tsx`: Logout action.

## Configuration files

- `package.json`: Scripts and dependencies.
- `next.config.ts`: Next.js configuration.
- `tsconfig.json`: TypeScript configuration and path aliases.
- `eslint.config.mjs`: Lint configuration.
- `jest.config.mjs`: Jest setup.
- `jest.setup.ts`: Test environment setup.

## Folder ownership guideline

- Add routes in `app/`
- Add reusable visual building blocks in `components/ui/`
- Add feature-specific presentation in `components/<feature>/`
- Add side-effect-free helpers in `lib/`
- Add persisted client state in `stores/`
- Add app-wide types in `types/`
- Add static artwork and icons in `public/`
- Add matching unit tests in `__tests__/`
