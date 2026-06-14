# Project Overview

## Product

Stayerra is positioned as a rental and booking frontend for:

- Rooms
- PG accommodations
- Hostels
- Flats

The current repository is a frontend starter that focuses on authentication, theme setup, and a dashboard shell that can later grow into a full booking platform.

## Tech stack

- Next.js 16.2.9 with the App Router
- React 19.2.4
- TypeScript
- Tailwind CSS 4
- Zustand for persisted client-side state
- Jest + Testing Library for unit testing

## Existing user-facing flow

1. Visiting `/` redirects to `/login`.
2. Users can switch between `/login` and `/signup`.
3. Signup collects `name`, `city`, `email`, and `password`.
4. Login collects `email` and `password`.
5. Form validation runs in shared helpers inside `lib/auth.ts`.
6. On success, a mock session is saved in the auth store.
7. The app routes the user to `/dashboard`.
8. Logout clears the stored session and sends the user back to `/login`.

## App strengths right now

- Clean separation between route groups, UI components, hooks, stores, and utilities
- Reusable form primitives
- Theme persistence already wired in
- Test coverage started for helper functions
- Good starter structure for extending booking features

## Good next feature candidates

- Real API integration for auth
- Protected dashboard routes
- Listing inventory management
- Search, filters, and availability
- Booking requests and payment flows
- Property details and image galleries
