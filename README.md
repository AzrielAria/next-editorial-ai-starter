# Next Editorial AI Starter

> **Antigravity Pro Legacy Asset #1** — Extracted clean boilerplate from the `KRONIK` flagship build so you can launch any future SaaS, client, or hackathon web app in under 2 minutes with production security and Editorial UX baked in.

## What's Pre-Wired
- **Next.js 16.5 + React 19 + Tailwind CSS v4** (`cacheComponents` + Turbopack)
- **Minimalist Editorial Design System**: Ivory (`#F7F2E9`), Warm Ink (`#1E1714`), Macedonian Crimson (`#8E1B2C`), Camel (`#C19A6B`), Newsreader + Plus Jakarta Sans + JetBrains Mono, WCAG AA `:focus-visible`, `44x44px` touch targets, and reusable UI State primitives (`src/components/editorial/ui-states.tsx`)
- **Single-Loop GSAP + Lenis Provider** (`src/components/providers/smooth-scroll-provider.tsx`) with `prefers-reduced-motion` support
- **Security Hardening**: CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, Next.js 16 `src/proxy.ts` Supabase SSR refresh (`HttpOnly`, `SameSite=Lax`, `Secure`), Zod env validation, uniform API error handler, sliding-window rate limiter, and SSRF IPv4/IPv6 guard
- **Testing & CI**: Vitest 5 (`vitest.config.mts`) + SSRF unit tests + GitHub Actions CI (`.github/workflows/ci.yml`)

## Usage
```bash
npm install
cp .env.example .env.local
npm run dev
```
