"use client";

import { useLanguage } from "@/lib/i18n";

export default function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] text-[var(--color-body)]">
      <div className="mx-auto max-w-[1280px] px-[32px] py-[40px]">
        <p className="font-mono text-[12px] uppercase tracking-[2.52px] text-[var(--color-mute)]">
          CekWiki
        </p>
        <p className="mt-2 text-[14px] text-[var(--color-body)]">{t.footer.tagline}</p>
        <p className="mt-6 text-[12px] text-[var(--color-mute)]">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}