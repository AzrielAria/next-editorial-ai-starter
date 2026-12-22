import Link from "next/link";

export default function StarterHomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-20">
      <p className="editorial-kicker mb-3">Pro Legacy Vault · Reusable Template</p>
      <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-6xl">
        Next Editorial AI Starter
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
        Pre-wired with Next.js 16 <code className="font-mono text-sm">proxy.ts</code>,
        Supabase SSR secure cookies, CSP/HSTS headers, Zod env validation,
        sliding-window rate limiting, SSRF guard, single-loop GSAP/Lenis motion,
        Vitest, and GitHub Actions CI.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/api/v1/health"
          className="touch-target inline-flex items-center bg-crimson px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory hover:bg-crimson-hover"
        >
          Verify /api/v1/health
        </Link>
      </div>
    </main>
  );
}
