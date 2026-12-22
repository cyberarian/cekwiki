"use client";

import { useLanguage } from "@/lib/i18n";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div>
      <section className="mb-[48px]">
        <p className="mb-4 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
          {t.home.badge}
        </p>
        <h1 className="max-w-[900px] text-[60px] font-normal leading-[60px] tracking-[-0.65px] text-[var(--color-ink-strong)]">
          {t.home.titleA}{" "}
          <span className="text-[var(--color-primary)]">{t.home.titleB}</span>{" "}
          {t.home.titleC}
        </h1>
        <p className="mt-6 max-w-[632px] text-[18px] leading-[28px] text-[var(--color-body)]">
          {t.home.desc}
        </p>
        <div className="mt-8 flex gap-3">
          <a
            href="/fact-checker"
            className="inline-flex h-11 items-center rounded-[6px] bg-[var(--color-primary)] px-5 text-[16px] font-semibold text-[var(--color-on-primary)] transition-opacity hover:opacity-90"
          >
            {t.home.openFactChecker}
          </a>
          <a
            href="/image-analyzer"
            className="inline-flex h-11 items-center rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-5 text-[16px] font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)]"
          >
            {t.home.openImageAnalyzer}
          </a>
        </div>
      </section>

      <div className="dashed-divider my-[48px]" />

      <section className="mb-[48px]">
        <p className="mb-6 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
          {t.home.tools}
        </p>
        <div className="grid grid-cols-1 gap-px border border-[var(--color-hairline)] md:grid-cols-2">
          {[
            {
              title: t.home.textFactChecker,
              desc: t.home.textFactCheckerDesc,
              href: "/fact-checker",
            },
            {
              title: t.home.imageAnalyzer,
              desc: t.home.imageAnalyzerDesc,
              href: "/image-analyzer",
            },
          ].map((c) => (
            <article
              key={c.title}
              className="border-b border-[var(--color-hairline)] p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
            >
              <h2 className="text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
                {c.title}
              </h2>
              <p className="mt-2 text-[16px] leading-[26px] text-[var(--color-body)]">
                {c.desc}
              </p>
              <a
                href={c.href}
                className="mt-4 inline-flex h-9 items-center rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-4 text-[14px] text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {t.home.open}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
          {t.home.howItWorks}
        </h2>
        <ol className="max-w-[632px] space-y-3 text-[16px] leading-[26px] text-[var(--color-ink)]">
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">01</span>
            {t.home.step1}
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">02</span>
            {t.home.step2}
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">03</span>
            {t.home.step3}
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">04</span>
            {t.home.step4}
          </li>
        </ol>
      </section>
    </div>
  );
}