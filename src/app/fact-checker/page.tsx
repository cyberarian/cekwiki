"use client";
import { useState } from "react";

const LANGS = [
  { code: "id", label: "Indonesian" },
  { code: "en", label: "US English" },
  { code: "ar", label: "Arabic" },
  { code: "zh", label: "Chinese" },
  { code: "ja", label: "Japanese" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "ru", label: "Russian" },
];

type ClaimResult = {
  claim: string;
  topic?: string;
  status: string;
  justification: string;
  relevant_wiki_quote?: string;
  source_url?: string;
};

export default function FactCheckerPage() {
  const [lang, setLang] = useState("id");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  type FactCheckResponse = {
  correctedText?: string;
  wiki?: { title?: string; url?: string };
  claims?: ClaimResult[];
  credibilityScore?: number;
  accurate?: number;
  total?: number;
};
  const [data, setData] = useState<FactCheckResponse | null>(null);

  async function check(e?: React.FormEvent) {
    e?.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch("/api/fact-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, language: lang }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request failed");
      setData(json);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  const statusColor = (s: string) => {
    if (s === "accurate") return "bg-[var(--color-primary)] text-[var(--color-on-primary)]";
    if (s === "inaccurate") return "bg-[var(--color-canvas-soft)] text-[var(--color-ink)] border border-[var(--color-hairline)]";
    if (s === "subjective") return "bg-[var(--color-canvas-soft)] text-[var(--color-body)] border border-[var(--color-hairline)]";
    return "bg-[var(--color-canvas-soft)] text-[var(--color-mute)] border border-[var(--color-hairline)]";
  };

  const words = text.split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <p className="mb-2 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
        TOOL
      </p>
      <h1 className="mb-2 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
        Fact Checker
      </h1>
      <p className="mb-8 max-w-[632px] text-[18px] leading-[28px] text-[var(--color-body)]">
        Paste text, pick a Wikipedia language, and verify each claim against Wikipedia.
      </p>

      <form onSubmit={check} className="mb-8">
        <fieldset className="mb-6 border-0 p-0">
          <legend className="mb-2 text-[12px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
            Wikipedia language
          </legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Wikipedia language">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                role="radio"
                aria-checked={lang === l.code}
                onClick={() => setLang(l.code)}
                className={`inline-flex h-8 items-center rounded-[9999px] border px-4 text-[14px] transition-colors ${
                  lang === l.code
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                    : "border-[var(--color-hairline)] bg-[var(--color-canvas)] text-[var(--color-body)] hover:border-[var(--color-primary)] hover:text-[var(--color-ink)]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
          <p className="mt-2 font-mono text-[12px] text-[var(--color-mute)]">
            Current: {lang.toUpperCase()}
          </p>
        </fieldset>

        <label htmlFor="fact-text" className="mb-2 block text-[12px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
          Input text
        </label>
        <textarea
          id="fact-text"
          className="w-full rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] p-3 text-[16px] leading-[26px] text-[var(--color-ink)] focus:border-[var(--color-primary)] focus:outline-none"
          placeholder="Enter or paste text to fact-check..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
        />
        <p className="mt-2 font-mono text-[12px] text-[var(--color-mute)]">
          Word count: {words} / 40,000
        </p>

        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="mt-4 inline-flex h-11 items-center rounded-[6px] bg-[var(--color-primary)] px-6 text-[16px] font-semibold text-[var(--color-on-primary)] transition-opacity disabled:opacity-50"
        >
          {loading ? "Checking…" : "Check facts"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mb-6 text-[14px] text-[var(--color-primary)]">
          {error}
        </p>
      )}

      {data && (
        <section aria-labelledby="results-heading" className="border-t border-[var(--color-hairline)] pt-8">
          <h2 id="results-heading" className="mb-4 text-[24px] font-bold leading-[32px] text-[var(--color-ink-strong)]">
            Results
          </h2>
          {data.correctedText !== text && (
            <p className="mb-4 text-[14px] text-[var(--color-body)]">
              Text has been corrected for typos.
            </p>
          )}
          {data.wiki && (
            <p className="mb-6 text-[14px] text-[var(--color-body)]">
              Reference:{" "}
              <a
                className="text-[var(--color-primary-deep)] underline decoration-[var(--color-hairline)] underline-offset-2 hover:text-[var(--color-primary)]"
                href={data.wiki.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {data.wiki.title}
              </a>
            </p>
          )}
          {data.claims?.length ? (
            <>
              <ul className="space-y-4">
                {data.claims.map((c: ClaimResult, i: number) => (
                  <li
                    key={i}
                    className="border border-[var(--color-hairline)] rounded-[8px] p-4 bg-[var(--color-canvas)]"
                  >
                    <span
                      className={`inline-block rounded-[9999px] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[2.52px] ${statusColor(c.status)}`}
                    >
                      {c.status}
                    </span>
                    <p className="mt-2 text-[16px] font-semibold leading-[24px] text-[var(--color-ink-strong)]">
                      Claim: {c.claim}
                    </p>
                    <p className="mt-1 text-[14px] leading-[20px] text-[var(--color-body)]">
                      {c.justification}
                    </p>
                    {c.relevant_wiki_quote && (
                      <blockquote className="mt-2 border-l-2 border-[var(--color-primary)] pl-3 text-[14px] italic text-[var(--color-body)]">
                        {c.relevant_wiki_quote}
                      </blockquote>
                    )}
                    {c.source_url && (
                      <p className="mt-2 text-[13px]">
                        <a
                          className="text-[var(--color-primary-deep)] underline decoration-[var(--color-hairline)] underline-offset-2 hover:text-[var(--color-primary)]"
                          href={c.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Wikipedia source
                        </a>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                                  <p className="text-[16px] font-semibold text-[var(--color-ink-strong)]">
                    Credibility score: {(data.credibilityScore ?? 0).toFixed(1)}% ({data.accurate ?? 0}/
                    {data.total ?? 0} accurate)
                  </p>
                <div className="mt-2 h-2 w-full rounded-full bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)]">
                  <div
                    className="h-2 rounded-full bg-[var(--color-primary)]"
                    style={{ width: `${data.credibilityScore ?? 0}%` }}
                    role="progressbar"
                    aria-valuenow={data.credibilityScore}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
              </div>
            </>
          ) : (
            <p className="text-[14px] text-[var(--color-body)]">
              No verifiable claims found.
            </p>
          )}
        </section>
      )}
    </div>
  );
}