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
          <p>{t.about.welcome}</p>
          <p>
            {t.about.reincarnationA}
            <a
              href="https://factcheckerid.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
            >
              {t.about.reincarnationUrl}
            </a>
            {t.about.reincarnationB}
          </p>
          <p>
            {t.about.inspired}{" "}
            <a
              href="https://parafactai.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCls}
            >
              https://parafactai.com/
            </a>
            {t.about.inspiredEnd}
          </p>
          <p>{t.about.empowered}</p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.advancedImage}
        </h2>
        <p className="mb-3 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.about.advancedImageDesc}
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
          {t.about.advancedImageEnd}
        </p>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.ownKeys}
        </h2>
        <p className="text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.about.ownKeysDesc}
        </p>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.aboutMe}
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>{t.about.aboutMe1}</p>
          <p>{t.about.aboutMe2}</p>
          <p>{t.about.aboutMe3}</p>
          <p>{t.about.aboutMe4}</p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.openToWork}
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>
            {t.about.openToWork1}{" "}
            <a
              href="mailto:cyberariani@gmail.com"
              className={linkCls}
            >
              cyberariani@gmail.com
            </a>
            .
          </p>
          <p>{t.about.openToWork2}</p>
          <p>{t.about.openToWork3}</p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.about.maintainer}
        </h2>
        <dl className="space-y-2 text-[16px] text-[var(--color-ink)]">
          <div className="flex gap-3">
            <dt className="font-semibold text-[var(--color-body)]">{t.about.name}</dt>
            <dd>Adnuri Mohamidi</dd>
          </div>
          <div className="flex gap-3">
            <dt className="font-semibold text-[var(--color-body)]">{t.about.email}</dt>
            <dd>
              <a
                href="mailto:cyberariani@gmail.com"
                className={linkCls}
              >
                cyberariani@gmail.com
              </a>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
