export default function Home() {
  return (
    <div>
      <section className="mb-[48px]">
        <p className="mb-4 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
          CEKWIKI
        </p>
        <h1 className="max-w-[900px] text-[60px] font-normal leading-[60px] tracking-[-0.65px] text-[var(--color-ink-strong)]">
          Verify facts with AI{" "}
          <span className="text-[var(--color-primary)]">and analyze images</span>{" "}
          with multimodal AI.
        </h1>
        <p className="mt-6 max-w-[632px] text-[18px] leading-[28px] text-[var(--color-body)]">
          CekWiki extracts claims from your text, checks them against Wikipedia in eight
          languages, and returns a credibility score. Upload any image for EXIF metadata
          and an AI description.
        </p>
        <div className="mt-8 flex gap-3">
          <a
            href="/fact-checker"
            className="inline-flex h-11 items-center rounded-[6px] bg-[var(--color-primary)] px-5 text-[16px] font-semibold text-[var(--color-on-primary)] transition-opacity hover:opacity-90"
          >
            Open Fact Checker →
          </a>
          <a
            href="/image-analyzer"
            className="inline-flex h-11 items-center rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-5 text-[16px] font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)]"
          >
            Open Image Analyzer
          </a>
        </div>
      </section>

      <div className="dashed-divider my-[48px]" />

      <section className="mb-[48px]">
        <p className="mb-6 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
          TOOLS
        </p>
        <div className="grid grid-cols-1 gap-px border border-[var(--color-hairline)] md:grid-cols-2">
          {[
            {
              title: "Text Fact Checker",
              desc: "Extract claims from text and verify them against Wikipedia in 8 languages.",
              href: "/fact-checker",
            },
            {
              title: "Image Analyzer",
              desc: "Extract EXIF metadata and get AI-powered descriptions of any image.",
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
                Open →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
          How it works
        </h2>
        <ol className="max-w-[632px] space-y-3 text-[16px] leading-[26px] text-[var(--color-ink)]">
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">01</span>
            Choose a Wikipedia language.
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">02</span>
            Paste text to verify.
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">03</span>
            AI extracts claims and verifies them against Wikipedia.
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-[13px] text-[var(--color-primary)]">04</span>
            Review the credibility score.
          </li>
        </ol>
      </section>
    </div>
  );
}