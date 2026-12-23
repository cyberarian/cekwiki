import type { Metadata } from "next";
import { Lekton } from "next/font/google";
import Link from "next/link";
import { LanguageProvider } from "@/lib/i18n";
import SiteNav from "@/components/site-nav";
import LanguageSwitcher from "@/components/language-switcher";
import SiteFooter from "@/components/site-footer";
import SkipLink from "@/components/skip-link";
import "./globals.css";

const lekton = Lekton({
  variable: "--font-typewriter",
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CekWiki",
    template: "%s | CekWiki",
  },
  description: "Verify facts with AI + Wikipedia. Analyze images with multimodal AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${lekton.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <LanguageProvider>
          <SkipLink />
          <header className="relative h-[64px] shrink-0 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
            <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-[32px]">
              <Link
                href="/"
                className="flex items-center gap-2 font-sans text-[18px] font-semibold tracking-tight text-[var(--color-ink-strong)]"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  className="h-6 w-6 shrink-0"
                >
                  <rect x="0" y="0" width="24" height="24" rx="6" fill="#0a0a0a" stroke="#3d3a39" strokeWidth="1" />
                  <path d="M5 12.5 L9.5 17 L17 6.5" stroke="#00d992" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="19" cy="5" r="3" fill="#ff3b30" />
                </svg>
                CekWiki
              </Link>
              <div className="flex items-center gap-3">
                <SiteNav />
                <LanguageSwitcher />
              </div>
            </div>
          </header>
          <main id="main" className="flex-1">
            <div className="mx-auto max-w-[1280px] px-[32px] py-[48px]">
              {children}
            </div>
          </main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}