# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page portfolio + shop site for "vidhaan's masterpieces" — an 11-year-old artist selling original art, plus a projects showcase and a blog. React 19 + TypeScript + Vite. Deployed as static files; checkout is handled via Venmo deep links (no backend, no cart, no database).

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

**Everything lives in `src/App.tsx`** (~1,300 lines). All pages, components, data, icons, and hooks are defined in that one file, separated by `// ─── SECTION ───` comment banners. When adding features, follow that convention rather than splitting into new files unless a piece is clearly reusable.

- **Navigation is state-based, not routed.** `App` holds `useState<Page>` where `Page` is a discriminated union (`landing | shop | projects | blog | post | product`). The `navigate(p)` function swaps the page, closes the mobile menu, and scrolls to top. The `<main key={pageKey}>` remount triggers the page-enter animation. There is **no react-router** — the URL never changes, so don't add links expecting deep-linking to work without introducing a router.
- **Content is hardcoded as module-level arrays** in `App.tsx`: `products` (shop items, each with `image` pointing into `public/`), `blogPosts`, and the project showcase data (`repolensStack`, `algoflowStack`, `happybellyMacros`, `algoflowBars`, etc.). To add a product or post, append to the relevant array — IDs are manual.
- **Checkout** is a Venmo deep link built inline in `ProductDetailPage` (`https://venmo.com/Minu-Agarwal?txn=pay&...`). The recipient handle and amount are encoded into the URL; there's no payment processing in-app.

## Styling — important

Despite the scaffolding, **this app does NOT use shadcn/ui or Tailwind utility classes for its actual UI.**

- All real styling lives in `src/index.css` (~1,900 lines) as **hand-written semantic class names** (`.hero`, `.card`, `.editorial-row`, `.project-feature`, `.marquee`, etc.) driven by CSS custom properties / design tokens defined in `:root` (`--bg`, `--ink`, `--accent`, `--serif`, etc.). When styling new UI, add a semantic class to `index.css` and reference it by name — match the existing magazine/editorial aesthetic.
- Tailwind's `@tailwind` directives are present and a full `src/components/ui/` shadcn library (48 components) plus `components.json` exist, **but `App.tsx` imports none of them.** Treat that directory as unused scaffolding; don't assume it's the component system. The shadcn CSS variables in `:root` are kept only so any stray utility classes don't break.
- **Icons are custom inline SVGs** defined at the top of `App.tsx` (`ArrowUpRight`, `GithubIcon`, `ScanIcon`, etc.) via a shared `svgBase()` helper. `lucide-react` is installed but not used by the app — add new icons as small SVG components in the same style.
- Interaction polish comes from two custom hooks in `App.tsx`: `useReveal` (IntersectionObserver scroll-in via a `.revealed` class) and `useTilt` (mouse-driven 3D tilt via CSS vars `--rx/--ry/--mx/--my`). Reuse these rather than reinventing.

The `@` alias maps to `src/` (configured in both `vite.config.ts` and `tsconfig.app.json`).

## The bundle step

`pnpm bundle` runs `scripts/generate-bundle.mjs`, which reads `dist/index.html`, inlines the hashed JS into a `<script type="module">` and CSS into a `<style>`, rewrites favicon/`/logo.png` paths to work over `file://`, and writes a single self-contained `bundle.html` at the repo root (copying `public/logo.png` next to it). This is how the site is shipped as one portable HTML file. If you change asset references or the entry HTML, re-run `pnpm bundle` and verify `bundle.html` opens correctly from disk.

## TypeScript notes

`tsconfig.app.json` is strict in ways that bite easily: `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, and `verbatimModuleSyntax` (so `import type { ... }` is required for type-only imports — see the top of `App.tsx`). `pnpm build` typechecks before bundling, so unused vars will fail the build.
