"use client";

import { useLanguage } from "@/lib/i18n";

export default function AboutPage() {
  const { t } = useLanguage();
  const linkCls =
    "text-[var(--color-primary-deep)] underline underline-offset-2 hover:text-[var(--color-primary)]";
  return (
    <div>
      <section className="rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p className="mb-2 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
            {t.about.badge}
          </p>
          <h1 className="mb-4 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
            {t.about.title}
          </h1>
          <p>{t.about.intro1}</p>
          <p>
            {t.about.originA}
            <a
              href="https://factcheckerid.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
            >
              {t.about.originLink}
            </a>
            {t.about.originB}
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.imageAnalysis}
        </h2>
        <p className="mb-3 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.about.imageAnalysisDesc}
        </p>
        <ul className="space-y-2 text-[16px] text-[var(--color-body)]">
          <li>
            <span className="font-semibold text-[var(--color-ink-strong)]">
              {t.about.qwen}
            </span>{" "}
            — {t.about.qwenDesc}
          </li>
          <li>
            <span className="font-semibold text-[var(--color-ink-strong)]">
              {t.about.openai}
            </span>{" "}
            — {t.about.openaiDesc}
          </li>
          <li>
            <span className="font-semibold text-[var(--color-ink-strong)]">
              {t.about.gemini}
            </span>{" "}
            — {t.about.geminiDesc}
          </li>
        </ul>
        <p className="mt-3 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.about.imageAnalysisEnd}
        </p>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.ownKeys}
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>{t.about.ownKeysDesc}</p>
          <p>{t.about.ownKeysEnd}</p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.creator}
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>{t.about.creator1}</p>
          <p>{t.about.creator2}</p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.contribute}
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>
            {t.about.licenseA}
            <a
              href="https://www.gnu.org/licenses/agpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
            >
              {t.about.licenseLink}
            </a>
            {t.about.licenseB}
          </p>
          <p>{t.about.contribute2}</p>
          <p>{t.about.contribute3}</p>
          <p>{t.about.contribute4}</p>
          <p>
            {t.about.contact}{" "}
            <a href={`mailto:${t.about.email}`} className={linkCls}>
              {t.about.email}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
