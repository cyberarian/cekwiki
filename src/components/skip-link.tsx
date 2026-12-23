"use client";

import { useLanguage } from "@/lib/i18n";

export default function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main" className="skip-link">
      {t.nav.skip}
    </a>
  );
}
