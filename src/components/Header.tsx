"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const base = `/${locale}`;
  const links = [
    { href: `${base}/experiences`, label: dict.nav.experiences },
    { href: `${base}/partners`, label: dict.nav.partners },
    { href: `${base}/about`, label: dict.nav.about },
    { href: `${base}/contact`, label: dict.nav.contact },
  ];

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("mobile-menu-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("mobile-menu-open");
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled || open ? "border-bone/10 bg-jade-deep/95 shadow-lg backdrop-blur-md" : "border-transparent bg-gradient-to-b from-ink/55 to-transparent"}`}>
      <div className="relative z-50 mx-auto flex h-18 max-w-7xl items-center justify-between gap-5 px-5 sm:h-20 sm:px-8">
        <Link href={base} className="font-display text-xl tracking-wide text-bone sm:text-2xl" onClick={() => setOpen(false)}>
          {dict.brand.name}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium tracking-wide text-bone/78 transition-colors hover:text-bone">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher locale={locale} label={dict.language.label} />
          <Link href={`${base}/contact`} className="bg-bronze-bright px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-jade-deep transition-colors hover:bg-bone">
            {dict.nav.cta}
          </Link>
        </div>

        <button type="button" className="relative flex h-10 w-10 items-center justify-center md:hidden" aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span className={`absolute h-px w-6 bg-bone transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-px w-6 bg-bone transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`absolute h-px w-6 bg-bone transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>

      <div className={`fixed inset-0 top-18 z-40 px-6 pt-16 transition-all duration-300 md:hidden ${open ? "visible pointer-events-auto translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-4 opacity-0"}`}>
        <div className="absolute inset-0 bg-jade-deep" aria-hidden />
        <nav className="relative z-10 flex flex-col gap-7" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="border-b border-bone/12 pb-5 font-display text-3xl text-bone" onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
          <LanguageSwitcher locale={locale} label={dict.language.label} />
          <Link href={`${base}/contact`} className="mt-3 inline-flex w-fit bg-bronze-bright px-6 py-3 text-sm font-semibold text-jade-deep" onClick={() => setOpen(false)}>{dict.nav.cta}</Link>
        </nav>
      </div>
    </header>
  );
}
