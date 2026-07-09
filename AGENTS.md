# Northline Landing Page

## Project Architecture

This is a TanStack Start marketing site deployed on Netlify. The primary user-facing experience lives in [src/routes/index.tsx](/opt/build/repo/src/routes/index.tsx), which defines the full landing page for the `/` route.

## Key Directories

- [src/routes](/opt/build/repo/src/routes): File-based TanStack Router routes.
- [src/styles.css](/opt/build/repo/src/styles.css): Global Tailwind import and base document styles.
- [public](/opt/build/repo/public): Static assets. [public/__forms.html](/opt/build/repo/public/__forms.html) registers the newsletter form with Netlify at build time.
- [netlify.toml](/opt/build/repo/netlify.toml): Netlify build and dev configuration.

## Coding Conventions

- Keep route components self-contained unless repeated UI emerges.
- Use Tailwind utility classes for page-level layout and styling.
- Use Lucide React icons for interface symbols.
- Preserve the editorial, professional aesthetic: restrained earth tones, sharp borders, asymmetric layout, and minimal card nesting.
- Keep form field names synchronized between the React form and `public/__forms.html`.

## Non-Obvious Decisions

The newsletter form posts to `/__forms.html` with `application/x-www-form-urlencoded` because this is an SSR-style app. Netlify Forms needs the static HTML skeleton to detect the form at build time, and AJAX submissions should target that static path instead of the application root.
