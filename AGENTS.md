# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A premium e-commerce landing page for **Yahya Foods — Velvet Almonds**. Ultra-clean luxury FMCG design built with TanStack Start, deployed on Netlify.

## Architecture

Single-page application. All landing page UI lives in `src/routes/index.tsx`. No backend or database required.

```
src/
  routes/
    __root.tsx      — HTML shell, Google Fonts (Playfair Display + DM Sans), meta tags
    index.tsx       — Full landing page: Navbar, Hero, ProductSpotlight, QualityHighlights,
                      ReviewsSection, UrgencyBanner, Footer, CartDrawer
  styles.css        — CSS custom properties, animation keyframes, shared utility classes
public/             — Brand logo + all Velvet Almonds product photos
```

## Design Tokens

| Variable | Value | Use |
|---|---|---|
| `--chocolate` | `#3C2A21` | Primary text, buttons |
| `--gold` | `#D4AF37` | Accents, hover, highlights |
| `--cream` | `#F9F8F6` | Alternating section backgrounds |

Typography: Playfair Display (serif headings) + DM Sans (body/UI)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (React 19 + Vite 7) |
| Styling | Tailwind CSS v4 + inline styles |
| Language | TypeScript 5 |
| Deployment | Netlify |

## Non-Obvious Decisions

- All components are co-located in `index.tsx` — appropriate for a single landing page.
- Shimmer button: `background-size: 200%` + CSS `background-position` transition, no JS.
- Review ticker: array doubled `[...REVIEWS, ...REVIEWS]` for seamless CSS infinite scroll.
- Cart state is React-only (no persistence) — this is a demo/landing page.
- Product image filenames contain spaces; browser encodes them automatically in `src` props.
- Tailwind v4 has no config file — configured via `@import "tailwindcss"` in `styles.css`.

## Asset Files (public/)

- Brand logo: `IMG_20260512_193619 (2).jpg`
- Hero image: `Photoroom-20260519_121520270.jpg`
- Product images: `Photoroom-20260519_100146144 (1).jpg`, `_115710038.jpg`, `_120123290.jpg`
- Quality strip: `_115833225.jpg`, `_121430196.jpg`, `_121750737.jpg`

## Development Commands

```bash
npm install
npm run dev      # → http://localhost:3000
npm run build    # Production build
```
