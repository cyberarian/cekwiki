import type { Metadata } from "next";
import { Cutive_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { LanguageProvider } from "@/lib/i18n";
import SiteNav from "@/components/site-nav";
import LanguageSwitcher from "@/components/language-switcher";
import SiteFooter from "@/components/site-footer";
import "./globals.css";

const cutiveMono = Cutive_Mono({
  variable: "--font-typewriter",
  weight: "400",
  subsets: ["latin"],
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
      className={`${cutiveMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <LanguageProvider>
          <a href="#main" className="skip-link">Skip to content</a>
          <header className="relative h-[64px] shrink-0 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
            <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-[32px]">
              <Link
                href="/"
                className="font-sans text-[18px] font-semibold tracking-tight text-[var(--color-ink-strong)]"
              >
                <Image src="/logo.svg" alt="CekWiki" width={108} height={24} className="h-6 w-auto" />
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