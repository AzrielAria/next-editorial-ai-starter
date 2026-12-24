"use client";

import { useLang } from "@/lib/i18n";

export function LanguageToggle() {
  const [lang, setLang] = useLang();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex shrink-0 items-center rounded-md border swiss-border bg-surface p-0.5 font-mono text-xs"
    >
      {(["id", "en"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`min-h-[36px] min-w-[36px] rounded px-2.5 font-medium uppercase transition-colors ${
              active
                ? "bg-indigo text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
