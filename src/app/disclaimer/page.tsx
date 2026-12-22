export default function DisclaimerPage() {
  return (
    <div>
      <p className="mb-2 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
        DISCLAIMER
      </p>
      <h1 className="mb-2 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
        Disclaimer 📝
      </h1>

      <section className="mt-6 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          Challenges and Problematic Aspects
        </h2>
        <p className="mb-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          While Wikipedia is a valuable resource for fact-checking, it is not
          without its challenges and problematic aspects. Here are a few key
          considerations:
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          Edit Wars and Vandalism:
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          Wikipedia articles can be subject to edit wars and vandalism, which may
          temporarily distort the information presented. Fact-checkers must be
          aware of these potential issues and verify information from multiple
          reliable sources.
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          Incomplete or Missing Information:
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          Wikipedia articles may not always have complete or up-to-date
          information on certain topics. Fact-checkers should use Wikipedia as one
          of many sources and cross-reference information to ensure accuracy.
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          Biased or Unbalanced Content:
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          Some Wikipedia articles may contain biased or unbalanced content,
          reflecting the perspectives of the editors. Fact-checkers should
          approach Wikipedia content critically and consider multiple viewpoints
          when assessing information.
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          Reliability of Sources:
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          While Wikipedia strives to cite reliable sources, the reliability of
          these sources can vary. Fact-checkers should evaluate the credibility of
          the sources cited in Wikipedia articles and seek additional verification
          when necessary.
        </p>

        <h3 className="mt-4 text-[16px] font-semibold text-[var(--color-ink-strong)]">
          Language-Specific Challenges:
        </h3>
        <p className="mt-1 text-[16px] leading-[26px] text-[var(--color-body)]">
          CekWiki is designed to support multiple languages, including
          Indonesian and English, with Wikipedia serving as the primary source for
          fact-checking. However, a significant disparity exists between the number
          of articles available in each language. As of December 22, 2026,
          Wikipedia Indonesia has approximately 808,312 articles, while Wikipedia
          English has 7,281,681 articles.
        </p>
        <p className="mt-2 text-[16px] leading-[26px] text-[var(--color-body)]">
          This disparity can lead to challenges in finding comprehensive
          information on certain topics, particularly for Indonesian-language
          fact-checking, where the limited number of articles may hinder the
          accuracy and reliability of fact-checking results.
        </p>
        <p className="mt-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          By understanding these challenges and problematic aspects, users of
          CekWiki can make more informed decisions when using Wikipedia as part
          of their fact-checking process.
        </p>
        <p className="mt-2 text-[16px] leading-[26px] text-[var(--color-body)]">
          We hope CekWiki proves to be a valuable resource in your quest for
          verified information. Happy fact-checking!
        </p>
      </section>
    </div>
  );
}