"use client";

import { useLang } from "@/lib/i18n";

const en = {
  brand: "next-editorial-ai-starter",
  badgeTop: "Open-Source Starter · Next.js 16 + Supabase SSR + Vitest 5",
  navModules: "Modules",
  navStructure: "Structure",
  navHealth: "API Health",
  heroTitleA: "Start a secure fullstack app in",
  heroTitleAccent: "two minutes",
  heroTitleB: ", not two days.",
  heroBody:
    "A clean Next.js starter with security headers, Supabase session refresh, URL safety checks, rate limiting, and automated tests already wired up—so you can focus on your product.",
  ctaPrimary: "Explore modules",
  ctaHealth: "Test /api/v1/health",
  ctaHealthBusy: "Checking…",
  terminalLabel: "Quick Start CLI",
  copyBtn: "Copy",
  copiedBtn: "Copied",
  healthOk: "Live check passed",
  healthFail: "Health check failed",
  modSectionTitle: "Built-in safety & structure",
  modSectionBody:
    "The boring, high-risk plumbing every web app needs, tested and ready out of the box.",
  mod1Badge: "URL Guard Active",
  mod1Title: "Safe outbound requests",
  mod1Body:
    "Blocks localhost, private network ranges, and cloud metadata addresses before fetching any user-supplied URL, including across redirects.",
  mod2Badge: "Rate Limit Ready",
  mod2Title: "Input validation & traffic limits",
  mod2Body:
    "Rejects unexpected payload fields with strict Zod schemas, returns consistent error responses, and throttles bursts with HTTP 429 headers.",
  mod3Badge: "200 OK · SSR Proxy",
  mod3Title: "Session cookies & security headers",
  mod3Body:
    "Refreshes Supabase SSR sessions via Next.js 16 proxy.ts with HttpOnly cookies alongside CSP, HSTS, X-Frame-Options, and nosniff headers.",
  structTitle: "Clean folder blueprint",
  structBody:
    "Transport routes, validators, domain logic, and UI states live in clear boundaries so unit tests run fast without booting the server.",
  footerNote: "MIT License · Extracted from the KRONIK & LedgerGuard builds.",
  footerGithub: "GitHub Repository",
  heroArtCaption: "Modular Architecture · Security & Tests Pre-Wired",
  readinessTitle: "Production readiness checklist",
  readinessSub: "Included out of the box on first clone.",
  ready1: "CSP, HSTS, X-Frame-Options: DENY & nosniff headers",
  ready2: "DNS + private IPv4/IPv6 SSRF guard with unit tests",
  ready3: "Next.js 16 proxy.ts with HttpOnly Supabase SSR cookies",
  ready4: "GitHub Actions CI (typecheck, lint, Vitest 5, build)",
  readinessCta: "Run live health check",
} as const;

type CopyShape = { [K in keyof typeof en]: string };

const id: CopyShape = {
  brand: "next-editorial-ai-starter",
  badgeTop: "Starter Open-Source · Next.js 16 + Supabase SSR + Vitest 5",
  navModules: "Modul",
  navStructure: "Struktur",
  navHealth: "Cek API",
  heroTitleA: "Mulai aplikasi fullstack yang aman dalam",
  heroTitleAccent: "dua menit",
  heroTitleB: ", bukan dua hari.",
  heroBody:
    "Template Next.js bersih dengan header keamanan, refresh sesi Supabase, proteksi URL keluar, pembatas trafik, dan tes otomatis yang sudah terpasang—tinggal fokus membangun fitur produkmu.",
  ctaPrimary: "Lihat modul inti",
  ctaHealth: "Uji /api/v1/health",
  ctaHealthBusy: "Mengecek…",
  terminalLabel: "Perintah Mulai Cepat",
  copyBtn: "Salin",
  copiedBtn: "Tersalin",
  healthOk: "Pengecekan berhasil",
  healthFail: "Pengecekan gagal",
  modSectionTitle: "Keamanan & fondasi bawaan",
  modSectionBody:
    "Bagian krusial yang selalu dibutuhkan setiap aplikasi web, sudah teruji dan siap langsung dipakai.",
  mod1Badge: "Proteksi URL Aktif",
  mod1Title: "Permintaan URL keluar yang aman",
  mod1Body:
    "Memblokir localhost, alamat jaringan privat, dan metadata cloud sebelum mengambil URL dari pengguna—termasuk saat terjadi redirect.",
  mod2Badge: "Rate Limit Siap",
  mod2Title: "Validasi input & batas trafik",
  mod2Body:
    "Menolak field asing dengan skema Zod ketat, mengembalikan format error seragam, dan membatasi lonjakan request dengan header HTTP 429.",
  mod3Badge: "200 OK · Proxy SSR",
  mod3Title: "Cookie sesi & header keamanan",
  mod3Body:
    "Menyegarkan sesi Supabase SSR lewat Next.js 16 proxy.ts dengan cookie HttpOnly serta header CSP, HSTS, X-Frame-Options, dan nosniff.",
  structTitle: "Struktur folder yang rapi",
  structBody:
    "Route API, validator, logika domain, dan komponen UI dipisahkan tegas agar unit test berjalan cepat tanpa perlu menyalakan server.",
  footerNote: "Lisensi MIT · Diekstrak dari proyek KRONIK & LedgerGuard.",
  footerGithub: "Repositori GitHub",
  heroArtCaption: "Arsitektur Modular · Keamanan & Tes Siap Pakai",
  readinessTitle: "Daftar siap produksi",
  readinessSub: "Sudah terpasang sejak pertama kali clone.",
  ready1: "Header CSP, HSTS, X-Frame-Options: DENY & nosniff",
  ready2: "SSRF guard DNS + IPv4/IPv6 privat lengkap dengan unit test",
  ready3: "Next.js 16 proxy.ts dengan cookie Supabase SSR HttpOnly",
  ready4: "GitHub Actions CI (typecheck, lint, Vitest 5, build)",
  readinessCta: "Jalankan cek health live",
};

export const copy = { en, id } as const;
export type CopyKey = keyof typeof en;

export function useT() {
  const [lang] = useLang();
  return (key: CopyKey): string => copy[lang][key];
}
