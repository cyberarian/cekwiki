export default function AboutPage() {
  return (
    <div>
      <p className="mb-2 font-mono text-[14px] font-semibold uppercase tracking-[2.52px] text-[var(--color-mute)]">
        ABOUT
      </p>
      <h1 className="mb-2 text-[36px] font-normal leading-[40px] tracking-[-0.9px] text-[var(--color-ink-strong)]">
        About CekWiki 🎯
      </h1>

      <div className="max-w-[760px] space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
        <p>
          Welcome to CekWiki, an open-source tool designed to help users verify
          information against reliable Wikipedia sources. My goal is to make
          fact-checking accessible to everyone, supporting multilingual
          functionality in eight languages, including Indonesian, English, Arabic,
          French, Spanish, Chinese, Japanese, and Russian.
        </p>
        <p>
          Inspired by the work of{" "}
          <a
            href="https://parafactai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-primary-deep)] underline decoration-[var(--color-hairline)] underline-offset-2 hover:text-[var(--color-primary)]"
          >
            https://parafactai.com/
          </a>
          , a pioneering platform in this space, I aim to create a tool that is both
          accurate and accessible. However, I acknowledge that this app is far from
          perfection and satisfaction, and I&apos;m committed to continually
          improving and refining it to meet the evolving needs of users.
        </p>
        <p>
          Empowered by an open-weight large language model served through Groq®, a
          state-of-the-art AI inference technology, CekWiki delivers efficient
          processing and faster results.
        </p>
      </div>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          Advanced Image Analysis
        </h2>
        <p className="mb-3 text-[16px] leading-[26px] text-[var(--color-body)]">
          Explore the power of cutting-edge multimodal AI with our flexible image
          analysis tool. Users can switch between advanced vision models:
        </p>
        <ul className="space-y-2 text-[16px] text-[var(--color-body)]">
          <li>
            <span className="font-semibold text-[var(--color-ink-strong)]">
              Qwen 3.8 27B (Groq)
            </span>{" "}
            — efficient image processing with quick and accurate visual insights.
          </li>
          <li>
            <span className="font-semibold text-[var(--color-ink-strong)]">
              Google Gemini Helium
            </span>{" "}
            — advanced multimodal model combining visual and contextual reasoning.
          </li>
        </ul>
        <p className="mt-3 text-[16px] leading-[26px] text-[var(--color-body)]">
          By offering multiple AI models, we empower users to choose the most
          suitable technology for their specific image analysis needs, ensuring
          flexibility and precision in visual information processing.
        </p>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          About Me
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>
            I&apos;m Adnuri Mohamidi, a librarian graduate with a strong interest in
            data and AI technology, and the creator and maintainer of
            CekWiki. With a background in the media industry as a Reference
            Librarian, I&apos;ve developed a passion for using AI to make a positive
            impact and promoting fact-based discourse.
          </p>
          <p>
            As a non-developer with a strong interest in AI, I&apos;ve built
            CekWiki using Claude Sonnet, a powerful tool for natural language
            processing. I believe that by working together, we can make a
            significant difference in promoting fact-based discourse and reducing
            the spread of misinformation.
          </p>
          <p>
            If you&apos;re interested in joining this initiative, I invite you to
            contribute to the project by submitting a pull request or reaching out
            to me directly. Your expertise and ideas can help us improve and expand
            the capabilities of CekWiki, making it an even more effective
            tool for promoting media literacy and combating misinformation.
          </p>
          <p>
            Together, let&apos;s work towards a more informed and responsible online
            community, leveraging the power of Claude Sonnet and our collective
            expertise to make a positive impact!
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          Open to Work
        </h2>
        <div className="space-y-4 text-[16px] leading-[26px] text-[var(--color-body)]">
          <p>
            I&apos;m open to full-time or part-time opportunities, both within and
            outside of this project. If you&apos;re interested in exploring
            potential collaborations or employment opportunities, please
            don&apos;t hesitate to reach out to me{" "}
            <a
              href="mailto:cyberariani@gmail.com"
              className="text-[var(--color-primary-deep)] underline decoration-[var(--color-hairline)] underline-offset-2 hover:text-[var(--color-primary)]"
            >
              cyberariani@gmail.com
            </a>
            .
          </p>
          <p>
            With a diverse range of experiences across multiple sectors, I&apos;ve
            had the privilege of working on projects in law, academia, and the
            automotive industry. Notably, I&apos;ve served as a Reference
            Librarian in the media industry, where I provided research support and
            information literacy training to journalists and media professionals,
            honing my skills in information retrieval and dissemination.
          </p>
          <p>
            As a librarian with a strong interest in data and AI technology, I have
            had the opportunity to explore and develop skills in various areas.
            With a solid foundation in online research and information literacy, I
            am well-versed in leveraging digital tools and resources to uncover
            insights and drive decision-making. My familiarity with AI concepts,
            particularly large language models (LLMs), has allowed me to stay
            up-to-date with the latest advancements in natural language processing
            and machine learning.
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[8px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-6">
        <h2 className="mb-3 text-[20px] font-semibold leading-[28px] text-[var(--color-ink-strong)]">
          Maintainer
        </h2>
        <dl className="space-y-2 text-[16px] text-[var(--color-ink)]">
          <div className="flex gap-3">
            <dt className="font-semibold text-[var(--color-body)]">Name</dt>
            <dd>Adnuri Mohamidi</dd>
          </div>
          <div className="flex gap-3">
            <dt className="font-semibold text-[var(--color-body)]">Email</dt>
            <dd>
              <a
                href="mailto:cyberariani@gmail.com"
                className="text-[var(--color-primary-deep)] underline decoration-[var(--color-hairline)] underline-offset-2 hover:text-[var(--color-primary)]"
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