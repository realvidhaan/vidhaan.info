# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page portfolio + shop site for "vidhaan's masterpieces" — a young artist selling original art (don't state their age on the site), plus a projects showcase and a blog. React 19 + TypeScript + Vite. Deployed as static files; checkout is handled via Venmo deep links (no backend, no cart, no database).

## Commands

```bash
pnpm dev        # Vite dev server with HMR
pnpm build      # tsc -b (typecheck) then vite build -> dist/
pnpm lint       # eslint over the repo
pnpm preview    # serve the production build locally
pnpm bundle     # build, then inline everything into a single bundle.html (see below)
```

Package manager is **pnpm** (see `pnpm-lock.yaml`). There is no test suite.

## Architecture

**Everything lives in `src/App.tsx`** (~700 lines). All pages, components, data, and hooks are defined in that one file, separated by `// ─── SECTION ───` comment banners. When adding features, follow that convention rather than splitting into new files unless a piece is clearly reusable.

- **Navigation is state-based, not routed.** `App` holds `useState<Page>` where `Page` is a discriminated union (`landing | shop | projects | blog | post | product`). The `navigate(p)` function swaps the page, closes the mobile menu, and scrolls to top. `<main key={pageKey}>` remounts per page so local state starts fresh; `Nav` and `Footer` sit outside it so the nav cells can animate between pages. There is **no react-router** — the URL never changes, so don't add links expecting deep-linking to work without introducing a router.
- **Content is hardcoded as module-level arrays** in `App.tsx`: `products` (each with `image` pointing into `public/`), `blogPosts`, and `projects`. To add a product, post or project, append to the relevant array — IDs are manual. `price: null` shows "Price coming soon" and hides the Venmo button. New products appear in the landing carousel automatically; `carouselOrder` controls their hanging order.
- **Checkout** is a Venmo deep link built inline in `ProductDetailPage` (`https://venmo.com/Minu-Agarwal?txn=pay&...`). The recipient handle and amount are encoded into the URL; there's no payment processing in-app.

## Styling — important

Despite the scaffolding, **this app does NOT use shadcn/ui or Tailwind utility classes for its actual UI.**

- All real styling lives in `src/index.css` as **hand-written semantic class names** (`.hero`, `.carousel`, `.strip`, `.ruled`, `.wall`, etc.) driven by CSS custom properties / design tokens defined in `:root` (`--paper`, `--night`, `--lily`, `--gutter`, etc.). When styling new UI, add a semantic class to `index.css` and reference it by name — match the existing look: ruled cells, square corners, one typeface (Archivo, using its width axis), oversized headings, colours drawn from the artwork. Avoid cards with shadows, numbered labels, glows and scroll-in fades.
- Tailwind's `@tailwind` directives are present and a full `src/components/ui/` shadcn library (48 components) plus `components.json` exist, **but `App.tsx` imports none of them.** Treat that directory as unused scaffolding; don't assume it's the component system. The shadcn CSS variables in `:root` are kept only so any stray utility classes don't break.
- Artwork is always rendered through `Framed`. Greeting cards come out unframed (`.is-card`); everything else is hung in a real antique frame (`public/frames/*.webp`, 100px 9-slices cut from Met Museum CC0 photos, applied with `border-image`). `frameFor` maps product id → frame; `--frame` sets the moulding width per context and should stay a whole number of pixels.
- `.wordmark` sizes the name to fill its container with a hardcoded font-size ratio (`cqw`). If the word, font, width axis or letter-spacing changes, re-measure that ratio.
- `useDrift` drives the landing carousel by nudging `scrollLeft` on a native scroll container whose items are rendered twice; it pauses on hover, focus, touch and drag, and respects reduced motion.

The `@` alias maps to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`).

## The bundle step

`pnpm bundle` runs `scripts/generate-bundle.mjs`, which reads `dist/index.html`, inlines the hashed JS into a `<script type="module">` and CSS into a `<style>`, rewrites favicon/`/logo.png` paths to work over `file://`, and writes a single self-contained `bundle.html` at the repo root (copying `public/logo.png` next to it). This is how the site is shipped as one portable HTML file. If you change asset references or the entry HTML, re-run `pnpm bundle` and verify `bundle.html` opens correctly from disk.

## TypeScript notes

`tsconfig.app.json` is strict in ways that bite easily: `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, and `verbatimModuleSyntax` (so `import type { ... }` is required for type-only imports — see the top of `App.tsx`). `pnpm build` typechecks before bundling, so unused vars will fail the build.
