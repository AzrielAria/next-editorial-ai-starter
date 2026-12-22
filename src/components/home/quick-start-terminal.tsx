"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";

const INSTALL_CMD = `git clone https://github.com/AzrielAria/next-editorial-ai-starter.git my-app
cd my-app && npm install
cp .env.example .env.local
npm run dev`;

export function QuickStartTerminal() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-label="Quick start terminal commands"
      className="mt-8 overflow-hidden rounded-lg border border-zinc-800 bg-terminal text-zinc-100"
    >
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800 px-4 py-2 font-mono text-xs text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-security" aria-hidden="true" />
          <span>Quick Start CLI</span>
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
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
        <code>{INSTALL_CMD}</code>
      </pre>
    </section>
  );
}
