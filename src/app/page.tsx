import { ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { QuickStartTerminal } from "@/components/home/quick-start-terminal";

const FEATURES = [
  {
    badge: "SSRF Guard Active",
    title: "DNS & Private CIDR Protection",
    body: "Blocks localhost, cloud metadata (169.254.169.254), RFC1918, and mapped IPv6 across redirects.",
  },
  {
    badge: "Rate Limit Ready",
    title: "Sliding-Window & Zod .strict()",
    body: "Allowlist boundary schemas with uniform error envelopes and HTTP 429 Retry-After headers.",
  },
  {
    badge: "200 OK · SSR Proxy",
    title: "Next.js 16 proxy.ts & CSP",
    body: "HttpOnly/SameSite/Secure Supabase SSR cookies plus CSP, HSTS, DENY framing, and nosniff.",
  },
] as const;

export default function StarterHomePage() {
  return (
    <div className="min-h-screen text-ink">
      <header className="sticky top-0 z-20 border-b swiss-border bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-security" aria-hidden="true" />
            <span className="font-mono text-sm font-semibold tracking-tight text-ink">
              next-editorial-ai-starter
            </span>
          </div>
          <nav aria-label="Primary navigation" className="flex items-center gap-2">
            <Link
              href="/api/v1/health"
              className="swiss-cta touch-target inline-flex items-center gap-1.5 rounded-md bg-indigo px-4 font-mono text-xs font-medium text-white hover:bg-indigo-hover"
            >
              <span>API Health</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-20">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-soft px-3 py-1 font-mono text-xs font-medium text-indigo">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Production Starter · Next.js 16 + Supabase SSR + Vitest 5</span>
        </div>

        <h1 className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-6xl">
          Ship secure fullstack AI apps in{" "}
          <span className="text-indigo">two minutes</span>, not two days.
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          A crisp Swiss boilerplate pre-wired with security headers, Supabase
          SSR cookie refresh, SSRF protection, sliding-window rate limiting,
          single-loop GSAP/Lenis motion, and GitHub Actions CI.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#modules"
            className="swiss-cta touch-target inline-flex items-center gap-2 rounded-md bg-indigo px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-hover"
          >
            <span>Explore Core Modules</span>
          </a>
          <Link
            href="/api/v1/health"
            className="swiss-cta touch-target inline-flex items-center gap-1.5 rounded-md border swiss-border bg-surface px-5 py-2.5 font-mono text-xs font-medium text-ink hover:border-indigo hover:text-indigo"
          >
            <span>GET /api/v1/health</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <QuickStartTerminal />

        <section
          id="modules"
          aria-label="Core starter modules"
          className="mt-12 grid gap-5 sm:grid-cols-3"
        >
          {FEATURES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-lg border swiss-border bg-surface p-6 transition-colors hover:border-indigo/45"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-security-soft px-2.5 py-1 font-mono text-[11px] font-medium text-security">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.badge}</span>
                </span>
                <h2 className="mt-4 text-base font-semibold tracking-tight text-ink">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
