"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import type { KeyProvider } from "@/lib/api-keys";

type Props = {
  providers: KeyProvider[];
  /** When this flips to true the box expands (e.g. after a rate-limit error). */
  openSignal?: boolean;
  keys: Record<KeyProvider, string>;
  save: (p: KeyProvider, value: string) => void;
  remove: (p: KeyProvider) => void;
};

export default function ApiKeyBox({ providers, openSignal = false, keys, save, remove }: Props) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [drafts, setDrafts] = useState<Partial<Record<KeyProvider, string>>>({});

  // Adjust during render (React's "storing information from previous renders"
  // pattern): expand the box when a key/rate-limit error signal arrives.
  const [prevSignal, setPrevSignal] = useState(openSignal);
  if (openSignal !== prevSignal) {
    setPrevSignal(openSignal);
    if (openSignal) setOpen(true);
  }

  return (
    <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="api-key-panel"
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="text-[16px] font-semibold text-[var(--color-ink-strong)]">
          {t.apiKey.title}
        </span>
        <span
          aria-hidden="true"
          className={`text-[var(--color-mute)] transition-transform ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      <div id="api-key-panel" hidden={!open} className="mt-3">
        <p className="text-[14px] leading-[20px] text-[var(--color-body)]">{t.apiKey.desc}</p>
        <div className="mt-4 space-y-3">
          {providers.map((p) => (
            <div key={p} className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor={`api-key-${p}`}
                className="w-[170px] shrink-0 text-[14px] text-[var(--color-ink)]"
              >
                {t.apiKey[p]}
              </label>
              <input
                id={`api-key-${p}`}
                type="password"
                autoComplete="off"
                spellCheck={false}
                placeholder={t.apiKey.placeholder}
                value={drafts[p] ?? ""}
                onChange={(e) => setDrafts((d) => ({ ...d, [p]: e.target.value }))}
                className="h-9 min-w-0 flex-1 rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] px-3 text-[14px] text-[var(--color-ink)] focus:border-[var(--color-primary)] focus:outline-none"
              />
              <button
                type="button"
                disabled={!drafts[p]?.trim()}
                onClick={() => {
                  const v = drafts[p]?.trim();
                  if (!v) return;
                  save(p, v);
                  setDrafts((d) => ({ ...d, [p]: "" }));
                }}
                className="h-9 rounded-[6px] bg-[var(--color-primary)] px-4 text-[14px] font-semibold text-[var(--color-on-primary)] transition-opacity disabled:opacity-50"
              >
                {t.apiKey.save}
              </button>
              <div className="flex items-center gap-3">
                {keys[p] && (
                  <span className="text-[12px] text-[var(--color-primary)]">{t.apiKey.saved}</span>
                )}
                {keys[p] && (
                  <button
                    type="button"
                    onClick={() => remove(p)}
                    className="h-9 rounded-[6px] border border-[var(--color-hairline)] px-3 text-[14px] text-[var(--color-body)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-ink)]"
                  >
                    {t.apiKey.remove}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
