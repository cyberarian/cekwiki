"use client";

import { useLanguage } from "@/lib/i18n";

export default function DisclaimerPage() {
  const { t } = useLanguage();
  return (
    <div>
      <p className="mb-2 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
        {t.disclaimer.badge}
      </p>
      <h1 className="mb-2 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
        {t.disclaimer.title}
      </h1>

      <section className="mt-6 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          {t.disclaimer.challenges}
        </h2>
        <p className="mb-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.challengesDesc}
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          {t.disclaimer.editWars}
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.editWarsDesc}
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          {t.disclaimer.incomplete}
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.incompleteDesc}
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          {t.disclaimer.biased}
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.biasedDesc}
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          {t.disclaimer.reliability}
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.reliabilityDesc}
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          {t.disclaimer.languageChallenges}
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.languageChallengesDesc}
        </p>
        <p className="mt-2 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.languageChallengesEnd}
        </p>
        <p className="mt-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.understanding}
        </p>
        <p className="mt-2 text-[16px] leading-[26px] text-[var(--color-body)]">
          {t.disclaimer.hope}
        </p>
      </section>
    </div>
  );
}