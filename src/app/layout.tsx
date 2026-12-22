import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "CekWiki",
  description: "Verify facts with AI + Wikipedia. Analyze images with multimodal AI.",
};

const nav = [
  { href: "/", label: "Home" },
  { href: "/fact-checker", label: "Fact Checker" },
  { href: "/image-analyzer", label: "Image Analyzer" },
  { href: "/about", label: "About" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <a href="#main" className="skip-link">Skip to content</a>
        <header className="h-[64px] shrink-0 border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-[32px]">
            <Link
              href="/"
              className="font-sans text-[18px] font-semibold tracking-tight text-[var(--color-ink-strong)]"
            >
              <Image src="/logo.svg" alt="CekWiki" width={108} height={24} className="h-6 w-auto" />
            </Link>
            <nav aria-label="Primary" className="flex items-center gap-2">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="inline-flex h-9 items-center rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-3 text-[14px] text-[var(--color-body)] transition-colors hover:text-[var(--color-ink)] hover:border-[var(--color-primary)]"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main id="main" className="flex-1">
          <div className="mx-auto max-w-[1280px] px-[32px] py-[48px]">
            {children}
          </div>
        </main>
        <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] text-[var(--color-body)]">
          <div className="mx-auto max-w-[1280px] px-[32px] py-[40px]">
            <p className="font-mono text-[11px] uppercase tracking-[2.52px] text-[var(--color-mute)]">
              CekWiki
             </p>
            <p className="mt-2 text-[14px] text-[var(--color-body)]">
              Verify facts with AI + Wikipedia. Analyze images with multimodal AI.
            </p>
            <p className="mt-6 text-[12px] text-[var(--color-mute)]">
              © CekWiki. Independent project.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}