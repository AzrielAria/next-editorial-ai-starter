import { ArrowUpRight, ShieldCheck, Terminal, Zap } from "lucide-react";
import Link from "next/link";

const FEATURES = [
  {
    badge: "SSRF Guard Active",
    title: "DNS & Private CIDR Protection",
    body: "Blocks localhost, cloud metadata (169.254.169.254), RFC1918, and IPv4-mapped IPv6 addresses across redirects.",
  },
  {
    badge: "Rate Limit Ready",
    title: "Sliding-Window Guard & Zod",
    body: "Boundary allowlist schemas (.strict()) paired with uniform API error envelopes and HTTP 429 Retry-After headers.",
  },
  {
    badge: "200 OK · SSR Proxy",
    title: "Next.js 16 proxy.ts & Security Headers",
    body: "HttpOnly/SameSite/Secure Supabase SSR cookies plus strict CSP, HSTS, X-Frame-Options: DENY, and nosniff.",
  },
] as const;

export default function StarterHomePage() {
  return (
    <div className="min-h-screen text-ink">
      <header className="sticky top-0 z-20 border-b swiss-border bg-surface/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-8">
          <span className="font-mono text-sm font-semibold tracking-tight text-ink">
            next-editorial-ai-starter
          </span>
          <Link
            href="/api/v1/health"
            className="touch-target inline-flex items-center gap-1.5 rounded-md bg-indigo px-4 text-xs font-mono font-medium text-white transition-colors hover:bg-indigo-hover"
          >
            <span>GET /api/v1/health</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-soft px-3 py-1 font-mono text-xs font-medium text-indigo">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Production Starter · Next.js 16 + Supabase SSR + Vitest 5</span>
        </div>

        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-6xl">
          Ship secure fullstack AI apps in{" "}
          <span className="text-indigo">two minutes</span>, not two days.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
          A crisp, zero-bloat foundation pre-wired with security headers,
          Supabase SSR cookie refresh, SSRF protection, sliding-window rate
          limiting, single-loop GSAP/Lenis motion, and GitHub Actions CI.
        </p>

        {/* High-Contrast Dark Terminal Block */}
        <section
          aria-label="Quick start terminal commands"
          className="mt-8 overflow-hidden rounded-lg border swiss-border bg-terminal text-zinc-100 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5 font-mono text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-security" />
              <span>Quick Start CLI</span>
            </span>
            <span className="rounded bg-security-soft px-2 py-0.5 text-[11px] text-security">
              200 OK
            </span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
            <code>{`git clone https://github.com/AzrielAria/next-editorial-ai-starter.git my-app
cd my-app && npm install
cp .env.example .env.local
npm run dev`}</code>
          </pre>
        </section>

        {/* Swiss Feature Bento */}
        <section className="mt-12 grid gap-5 sm:grid-cols-3">
          {FEATURES.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border swiss-border bg-surface p-6"
            >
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
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
