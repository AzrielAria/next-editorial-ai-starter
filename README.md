# Next Editorial AI Starter

A clean, production-ready **Next.js 16 + TypeScript + Tailwind CSS v4** boilerplate styled as a **Crisp Swiss Dev-Tool** (`#FAFAFA` dot-grid canvas, `#FFFFFF` cards, `#121318` terminal blocks, `#4F46E5` Indigo, `#0D9488` Security Teal) with a built-in **bilingual `ID | EN` toggle**.

Extracted from the **KRONIK** and **LedgerGuard** builds so you can start any fullstack or AI web app in two minutes with security and clean architecture already wired.

## What's Pre-Wired
- **Next.js 16.5 + React 19 + Tailwind CSS v4** (`cacheComponents` + Turbopack)
- **Crisp Swiss Dev-Tool UI**: Plus Jakarta Sans + JetBrains Mono, WCAG AA `:focus-visible`, `44x44px` touch targets, interactive `/api/v1/health` probe, and `ID | EN` language switcher
- **Single-Loop GSAP + Lenis Provider** (`src/components/providers/smooth-scroll-provider.tsx`) with `prefers-reduced-motion` support
- **Security Hardening**: CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, Next.js 16 `src/proxy.ts` Supabase SSR refresh (`HttpOnly`, `SameSite=Lax`, `Secure`), Zod env validation, uniform API error handler, sliding-window rate limiter, and SSRF IPv4/IPv6 guard
- **Testing & CI**: Vitest 5 (`vitest.config.mts`) + SSRF unit tests + GitHub Actions CI (`.github/workflows/ci.yml`)

## Quick Start
```bash
git clone https://github.com/AzrielAria/next-editorial-ai-starter.git my-app
cd my-app
npm install
cp .env.example .env.local
npm run dev
```
