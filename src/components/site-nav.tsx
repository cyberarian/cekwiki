"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n";

export default function SiteNav() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the route changes (adjusting state during
  // render per React's "storing information from previous renders" pattern).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  // Escape closes the open mobile menu and returns to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const nav = [
    { href: "/", label: t.nav.home },
    { href: "/fact-checker", label: t.nav.factChecker },
    { href: "/image-analyzer", label: t.nav.imageAnalyzer },
    { href: "/about", label: t.nav.about },
    { href: "/disclaimer", label: t.nav.disclaimer },
  ];

  const linkCls = (active: boolean) =>
    `inline-flex h-9 items-center rounded-[6px] border px-3 text-[14px] transition-colors ${
      active
        ? "border-[var(--color-primary)] text-[var(--color-ink-strong)]"
        : "border-[var(--color-hairline)] bg-[var(--color-canvas)] text-[var(--color-body)] hover:border-[var(--color-primary)] hover:text-[var(--color-ink)]"
    }`;

  return (
    <>
      <nav aria-label={t.nav.primary} className="hidden items-center gap-2 lg:flex">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            aria-current={pathname === n.href ? "page" : undefined}
            className={linkCls(pathname === n.href)}
          >
            {n.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="inline-flex h-9 items-center rounded-[6px] border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-3 text-[14px] text-[var(--color-body)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-ink)] lg:hidden"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? t.nav.close : t.nav.menu}
      </button>

      <div
        id="primary-nav"
        hidden={!open}
        className="absolute left-0 right-0 top-full border-b border-[var(--color-hairline)] bg-[var(--color-canvas)] lg:hidden"
      >
        <nav
          aria-label={t.nav.primary}
          className="mx-auto flex max-w-[1280px] flex-col gap-1 px-[32px] py-4"
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={linkCls(pathname === n.href)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
