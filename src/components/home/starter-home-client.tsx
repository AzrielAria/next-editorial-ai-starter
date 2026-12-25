"use client";

import {
  Activity,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FolderTree,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { LanguageToggle } from "@/components/common/language-toggle";
import { useT } from "@/lib/copy";

const INSTALL_CMD = `git clone https://github.com/AzrielAria/next-editorial-ai-starter.git my-app
cd my-app && npm install
cp .env.example .env.local
npm run dev`;

const BLUEPRINT = [
  { path: "src/proxy.ts", note: "Supabase SSR cookie refresh + security boundary" },
  { path: "src/app/api/v1/health/route.ts", note: "Readiness probe with uniform JSON envelope" },
  { path: "src/server/rag/ssrf-guard.ts", note: "DNS & private IPv4/IPv6 SSRF blocker" },
  { path: "src/server/http/rate-limit.ts", note: "Sliding-window limiter with Retry-After" },
  { path: "src/server/http/errors.ts", note: "Typed AppError -> clean HTTP responses" },
  { path: "src/server/__tests__/ssrf-guard.test.ts", note: "Vitest 5 automated security suite" },
] as const;

export function StarterHomeClient() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const [checking, setChecking] = useState(false);
  const [healthResult, setHealthResult] = useState<{
    ok: boolean;
    status: number;
    ms: number;
    payload: string;
  } | null>(null);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function handleHealthCheck() {
    setChecking(true);
    const start = performance.now();
    try {
      const res = await fetch("/api/v1/health", { cache: "no-store" });
      const json = await res.json();
      setHealthResult({
        ok: res.ok,
        status: res.status,
        ms: Math.max(1, Math.round(performance.now() - start)),
        payload: JSON.stringify(json, null, 2),
      });
    } catch {
      setHealthResult({
        ok: false,
        status: 0,
        ms: Math.max(1, Math.round(performance.now() - start)),
        payload: '{"error":"Unable to reach /api/v1/health"}',
      });
    } finally {
      setChecking(false);
    }
  }

  const modules = [
    { badge: t("mod1Badge"), title: t("mod1Title"), body: t("mod1Body") },
    { badge: t("mod2Badge"), title: t("mod2Title"), body: t("mod2Body") },
    { badge: t("mod3Badge"), title: t("mod3Title"), body: t("mod3Body") },
  ];

  return (
    <div className="min-h-screen text-ink">
      <header className="sticky top-0 z-20 border-b swiss-border bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-security"
              aria-hidden="true"
            />
            <span className="truncate font-mono text-xs font-semibold tracking-tight text-ink sm:text-sm">
              {t("brand")}
            </span>
          </div>
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2 sm:gap-3"
          >
            <a
              href="#modules"
              className="touch-target hidden items-center px-2 text-sm text-ink-muted hover:text-ink sm:inline-flex"
            >
              {t("navModules")}
            </a>
            <a
              href="#structure"
              className="touch-target hidden items-center px-2 text-sm text-ink-muted hover:text-ink md:inline-flex"
            >
              {t("navStructure")}
            </a>
            <LanguageToggle />
            <a
              href="/api/v1/health"
              className="swiss-cta touch-target inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-indigo px-3 font-mono text-xs font-medium text-white hover:bg-indigo-hover sm:px-4"
            >
              <span>{t("navHealth")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        {/* Mobbin 2-Column Swiss Industrial Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-soft px-3 py-1 font-mono text-xs font-medium text-indigo">
              <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t("badgeTop")}</span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-5xl">
              {t("heroTitleA")}{" "}
              <span className="text-indigo">{t("heroTitleAccent")}</span>
              {t("heroTitleB")}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {t("heroBody")}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#modules"
                className="swiss-cta touch-target inline-flex items-center gap-2 rounded-md bg-indigo px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-hover"
              >
                <span>{t("ctaPrimary")}</span>
              </a>
              <button
                type="button"
                onClick={handleHealthCheck}
                disabled={checking}
                className="swiss-cta touch-target inline-flex items-center gap-2 rounded-md border swiss-border bg-surface px-4 py-2.5 font-mono text-xs font-medium text-ink hover:border-indigo hover:text-indigo disabled:opacity-60"
              >
                <Activity className="h-3.5 w-3.5 text-security" aria-hidden="true" />
                <span>{checking ? t("ctaHealthBusy") : t("ctaHealth")}</span>
              </button>
            </div>
          </div>

          {/* Bespoke Swiss Industrial Modular Blocks Visual */}
          <figure className="min-w-0 overflow-hidden rounded-xl border swiss-border bg-surface shadow-xs lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-chalk">
              <Image
                src="/images/starter-editorial-art.jpg"
                alt="Isometric Swiss modular white ceramic blocks connected with electric indigo and security teal joints"
                width={1408}
                height={792}
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 border-t swiss-border bg-surface px-4 py-2.5 font-mono text-[11px] text-ink-muted">
              <span className="font-medium text-ink">{t("heroArtCaption")}</span>
              <span className="rounded bg-security-soft px-2 py-0.5 text-security">
                MIT
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Mobbin Asymmetric Bento: Quick Start CLI + Production Readiness Checklist */}
        <section
          aria-label="Quick start and readiness"
          className="mt-12 grid gap-6 lg:grid-cols-12"
        >
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-zinc-800 bg-terminal text-zinc-100">
              <div className="flex items-center justify-between gap-2 border-b border-zinc-800 px-4 py-2 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-security" aria-hidden="true" />
                  <span>{t("terminalLabel")}</span>
                </span>
                <div className="flex items-center gap-2">
                  <span className="hidden rounded bg-security-soft px-2 py-0.5 text-[11px] text-security sm:inline-flex">
                    200 OK
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy quick start commands"
                    className="swiss-cta touch-target inline-flex items-center gap-1.5 rounded border border-zinc-700 bg-zinc-900 px-3 text-[11px] text-zinc-200 hover:border-security hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-security" aria-hidden="true" />
                        <span>{t("copiedBtn")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t("copyBtn")}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
                <code>{INSTALL_CMD}</code>
              </pre>
            </div>

            {healthResult ? (
              <div
                role="status"
                aria-live="polite"
                className="overflow-hidden rounded-lg border swiss-border bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b swiss-border px-4 py-2 font-mono text-xs">
                  <span
                    className={
                      healthResult.ok
                        ? "font-medium text-security"
                        : "font-medium text-red-600"
                    }
                  >
                    {healthResult.ok ? t("healthOk") : t("healthFail")} · HTTP{" "}
                    {healthResult.status}
                  </span>
                  <span className="text-ink-muted">{healthResult.ms} ms</span>
                </div>
                <pre className="overflow-x-auto bg-terminal p-4 font-mono text-xs text-zinc-200">
                  <code>{healthResult.payload}</code>
                </pre>
              </div>
            ) : null}
          </div>

          <aside className="flex min-w-0 flex-col justify-between rounded-lg border swiss-border bg-surface p-6 lg:col-span-5">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-ink">
                {t("readinessTitle")}
              </h2>
              <p className="mt-1 text-xs text-ink-muted">{t("readinessSub")}</p>
              <ul className="mt-4 space-y-2.5 text-xs text-ink">
                {[t("ready1"), t("ready2"), t("ready3"), t("ready4")].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-security"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <button
              type="button"
              onClick={handleHealthCheck}
              disabled={checking}
              className="swiss-cta touch-target mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border swiss-border bg-chalk px-4 py-2.5 font-mono text-xs font-medium text-ink hover:border-indigo hover:text-indigo disabled:opacity-60"
            >
              <Activity className="h-3.5 w-3.5 text-security" aria-hidden="true" />
              <span>{checking ? t("ctaHealthBusy") : t("readinessCta")}</span>
            </button>
          </aside>
        </section>

        {/* Core Modules — Visual Security Gates + 3 Pre-Wired Safety Layers */}
        <section id="modules" aria-label="Core starter modules" className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {t("modSectionTitle")}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
            {t("modSectionBody")}
          </p>

          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border swiss-border bg-surface lg:col-span-5">
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-chalk lg:aspect-auto lg:min-h-[260px]">
                <Image
                  src="/images/starter-security-art.jpg"
                  alt="Three sequential frosted optical glass security gates with electric indigo and security teal locking pins"
                  width={1408}
                  height={792}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 border-t swiss-border bg-surface px-4 py-2.5 font-mono text-[11px] text-ink-muted">
                <span>SSRF · Rate Limit · CSP Proxy</span>
                <span className="text-security">Defense-in-depth</span>
              </figcaption>
            </figure>

            <div className="grid min-w-0 gap-4 lg:col-span-7">
              {modules.map((item) => (
                <article
                  key={item.title}
                  className="flex min-w-0 flex-col justify-between rounded-lg border swiss-border bg-surface p-5 transition-colors hover:border-indigo/45"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-security-soft px-2.5 py-1 font-mono text-[11px] font-medium text-security">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.badge}</span>
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Folder Blueprint */}
        <section
          id="structure"
          aria-label="Project folder structure"
          className="mt-14 rounded-lg border swiss-border bg-surface p-6"
        >
          <div className="flex items-center gap-2 text-indigo">
            <FolderTree className="h-4 w-4" aria-hidden="true" />
            <h2 className="text-lg font-semibold tracking-tight text-ink">
              {t("structTitle")}
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-ink-muted">{t("structBody")}</p>

          <ul className="mt-5 divide-y divide-zinc-200 border-t swiss-border">
            {BLUEPRINT.map((row) => (
              <li
                key={row.path}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <code className="font-mono text-xs font-medium text-ink">
                  {row.path}
                </code>
                <span className="text-xs text-ink-muted">{row.note}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mt-12 border-t swiss-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-ink-muted sm:px-8">
          <span>{t("footerNote")}</span>
          <a
            href="https://github.com/AzrielAria/next-editorial-ai-starter"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-ink hover:text-indigo"
          >
            {t("footerGithub")} ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
