"use client";
import { useEffect, useRef, useState } from "react";
import * as exifr from "exifr";
import { useLanguage } from "@/lib/i18n";

type Analysis = {
  description?: string;
  objects_identified?: string[];
  text_content?: string;
  notable_features?: string[];
  context?: string;
};

export default function ImageAnalyzerPage() {
  const { t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [model, setModel] = useState("qwen/qwen3.8-27b");
  const [metadata, setMetadata] = useState<{
    name: string;
    size: number;
    type: string;
    exif: Record<string, unknown>;
  } | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  async function onFile(f: File) {
    setFile(f);
    setAnalysis(null);
    setError(null);
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    const url = URL.createObjectURL(f);
    previewUrlRef.current = url;
    setPreview(url);
    try {
      const exif = await exifr.parse(f, { gps: true });
      setMetadata({ name: f.name, size: f.size, type: f.type, exif: exif || {} });
    } catch {
      setMetadata({ name: f.name, size: f.size, type: f.type, exif: {} });
    }
  }

  function toBase64(f: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const res = r.result as string;
        resolve(res.split(",")[1]);
      };
      r.onerror = reject;
      r.readAsDataURL(f);
    });
  }

  async function analyze(e?: React.FormEvent) {
    e?.preventDefault();
    if (!file) return;
    setLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const b64 = await toBase64(file);
      const res = await fetch("/api/analyze-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: b64, mimeType: file.type || "image/jpeg", model }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || t.imageAnalyzer.requestFailed);
      setAnalysis(json);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.imageAnalyzer.requestFailed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <p className="mb-2 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
        {t.imageAnalyzer.tool}
      </p>
      <h1 className="mb-2 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
        {t.imageAnalyzer.title}
      </h1>
      <p className="mb-8 max-w-[632px] text-[18px] leading-[28px] text-[var(--color-body)]">
        {t.imageAnalyzer.desc}
      </p>

      <form onSubmit={analyze} className="mb-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <label className="flex-1">
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
              {t.imageAnalyzer.uploadImage}
            </span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onFile(f);
                e.target.value = "";
              }}
              className="block w-full text-[14px] text-[var(--color-ink)] file:mr-3 file:rounded-[6px] file:border file:border-[var(--color-hairline)] file:bg-[var(--color-canvas-soft)] file:px-3 file:py-1.5 file:text-[14px] file:text-[var(--color-ink)]"
            />
          </label>
          <label>
            <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
              {t.imageAnalyzer.aiModel}
            </span>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="h-9 rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] px-3 text-[14px] text-[var(--color-ink)] focus:border-[var(--color-primary)] focus:outline-none"
            >
              <option value="qwen/qwen3.8-27b">Qwen 3.8 27B (Groq)</option>
              <option value="gemini-helium">Google Gemini Helium</option>
            </select>
          </label>
        </div>

        {file && (
          <button
            type="submit"
            disabled={loading}
            className="mt-4 inline-flex h-11 items-center rounded-[6px] bg-[var(--color-primary)] px-6 text-[16px] font-semibold text-[var(--color-on-primary)] transition-opacity disabled:opacity-50"
          >
            {loading ? t.imageAnalyzer.analyzing : t.imageAnalyzer.analyzeImage}
          </button>
        )}
      </form>

      {error && (
        <p role="alert" className="mb-6 text-[14px] text-[var(--color-primary)]">
          {error}
        </p>
      )}

      {file && (
        <div className="mb-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
            <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
              {t.imageAnalyzer.preview}
            </h2>
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Uploaded image preview"
                className="max-h-80 rounded-[4px]"
              />
            )}
          </section>
          <section className="rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
            <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
              {t.imageAnalyzer.metadata}
            </h2>
            {metadata && (
              <dl className="space-y-1 text-[14px] text-[var(--color-ink)]">
                <div className="flex gap-2">
                  <dt className="font-semibold text-[var(--color-body)]">{t.imageAnalyzer.name}</dt>
                  <dd>{metadata.name}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-[var(--color-body)]">{t.imageAnalyzer.type}</dt>
                  <dd>{metadata.type}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-[var(--color-body)]">{t.imageAnalyzer.size}</dt>
                  <dd>{(metadata.size / 1024).toFixed(1)} KB</dd>
                </div>
                {metadata.exif && Object.keys(metadata.exif).length > 0 ? (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-[var(--color-body)]">
                      {t.imageAnalyzer.exifTags.replace("{count}", String(Object.keys(metadata.exif).length))}
                    </summary>
                    <pre className="mt-2 max-h-60 overflow-auto rounded-[6px] bg-[var(--color-canvas-soft)] p-3 text-[13px] text-[var(--color-canvas-text-soft)]">
                      {JSON.stringify(metadata.exif, null, 2)}
                    </pre>
                  </details>
                ) : (
                  <p className="text-[var(--color-mute)]">{t.imageAnalyzer.noExif}</p>
                )}
              </dl>
            )}
          </section>
        </div>
      )}

      {analysis && (
        <section
          aria-labelledby="analysis-heading"
          className="rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6 space-y-4"
        >
          <h2 id="analysis-heading" className="text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
            {t.imageAnalyzer.analysis}
          </h2>
          {analysis.description && (
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--color-ink-strong)]">{t.imageAnalyzer.description}</h3>
              <p className="mt-1 text-[14px] leading-[20px] text-[var(--color-body)]">{analysis.description}</p>
            </div>
          )}
          {analysis.objects_identified?.length ? (
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--color-ink-strong)]">{t.imageAnalyzer.objects}</h3>
              <div className="mt-1 flex flex-wrap gap-2">
                {analysis.objects_identified.map((o, i) => (
                  <span
                    key={i}
                    className="rounded-[9999px] border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] px-3 py-1 text-[13px] text-[var(--color-ink)]"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          {analysis.text_content && (
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--color-ink-strong)]">{t.imageAnalyzer.textInImage}</h3>
              <pre className="mt-1 rounded-[6px] bg-[var(--color-canvas-soft)] p-3 text-[13px] text-[var(--color-canvas-text-soft)]">
                {analysis.text_content}
              </pre>
            </div>
          )}
          {analysis.notable_features?.length ? (
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--color-ink-strong)]">{t.imageAnalyzer.notableFeatures}</h3>
              <ul className="mt-1 list-disc pl-5 text-[14px] text-[var(--color-body)]">
                {analysis.notable_features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {analysis.context && (
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--color-ink-strong)]">{t.imageAnalyzer.context}</h3>
              <p className="mt-1 text-[14px] leading-[20px] text-[var(--color-body)]">{analysis.context}</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}