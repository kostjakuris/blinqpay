# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run ESLint
```

No test suite is configured yet.

## Architecture

This is a **Next.js 16** app (see AGENTS.md — read `node_modules/next/dist/docs/` before writing Next.js code). Source lives under `src/`:

- `src/app/` — App Router pages and layouts. `layout.tsx` wraps all pages with `<Header>` and global CSS.
- `src/components/` — Feature components, each in a subfolder with a `.tsx` file and a co-located `.module.scss` file for styles.
- `public/icons/` — SVG/TSX icon components (e.g. `Logo.tsx`, `Statistics.tsx`).
- `public/fonts/` — Self-hosted Proxima Nova TTF files referenced from `globals.css`.

## Styling

The project uses **Tailwind CSS v4** + **SCSS Modules** together:

- Global styles and Tailwind config are in `src/app/globals.css`. Tailwind v4 uses `@theme {}` (not `tailwind.config.js`) for custom tokens.
- Custom breakpoints: `mobile` (479px), `mini-tablet` (769px), `tablet` (1023px), `laptop` (1439px).
- Custom colors: `light-orange`, `light-yellow`, `dark-blue`, `light-blue` — defined as CSS vars in `:root` and exposed as Tailwind tokens in `@theme`.
- Reusable Tailwind component classes are defined with `@layer components` in `globals.css` (e.g. `.content-container`, `.text-base-regular`, `.text-base-bold`).
- Component-specific styles use SCSS Modules (BEM-ish naming).

## Code Style

Prettier is enforced (config in `.prettierrc.json`):
- Tabs for indentation, tab width 3
- Single quotes, no semicolons
- `prettier-plugin-tailwindcss` sorts Tailwind classes automatically
- JSX uses single quotes (`jsxSingleQuote: true`)

Path alias `@/` maps to the repo root (e.g. `@/src/components/...`, `@/public/icons/...`).