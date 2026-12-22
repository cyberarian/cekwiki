"use client";

import { useLanguage } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-1 rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-1">
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-[4px] px-2 py-1 text-[12px] font-semibold ${lang === "en" ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : "text-[var(--color-body)]"}`}
        aria-label="English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("id")}
        aria-pressed={lang === "id"}
        className={`rounded-[4px] px-2 py-1 text-[12px] font-semibold ${lang === "id" ? "bg-[var(--color-primary)] text-[var(--color-on-primary)]" : "text-[var(--color-body)]"}`}
        aria-label="Bahasa Indonesia"
      >
        ID
      </button>
    </div>
  );
}