"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getSiteContent } from "@/lib/site-content";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const base = `/${locale}`;
  const nav = getSiteContent(locale).nav;
  const desktopLinks = [
    { href: `${base}/services`, label: nav.services },
    { href: `${base}/private-journeys`, label: nav.privateJourneys },
    { href: `${base}/health-concierge`, label: nav.health },
    { href: `${base}/experiences`, label: nav.experiences },
    { href: `${base}/about`, label: nav.about },
  ];
  const mobileLinks = [
    ...desktopLinks,
    { href: `${base}/concierge`, label: nav.concierge },
    { href: `${base}/how-it-works`, label: nav.process },
    { href: `${base}/faq`, label: nav.faq },
    { href: `${base}/contact`, label: nav.contact },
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
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled || open ? "border-bone/10 bg-jade-deep/96 shadow-lg backdrop-blur-md" : "border-transparent bg-gradient-to-b from-ink/65 to-transparent"}`}>
      <div className="relative z-50 mx-auto flex h-18 max-w-7xl items-center justify-between gap-5 px-5 sm:h-20 sm:px-8">
        <Link href={base} className="flex min-w-fit flex-col text-bone" onClick={() => setOpen(false)}>
          <span className="font-display text-xl font-semibold sm:text-2xl">SUYU</span>
          <span className="hidden text-[10px] text-bone/60 sm:block">China Health & Lifestyle Concierge</span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {desktopLinks.map((link) => <Link key={link.href} href={link.href} className="text-sm font-medium text-bone/78 transition-colors hover:text-bone">{link.label}</Link>)}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher locale={locale} label={dict.language.label} />
          <Link href={`${base}/contact`} className="bg-bronze-bright px-5 py-2.5 text-xs font-semibold text-jade-deep transition-colors hover:bg-bone">{nav.cta}</Link>
        </div>

        <button type="button" className="relative flex h-10 w-10 items-center justify-center md:hidden" aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span className={`absolute h-px w-6 bg-bone transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-px w-6 bg-bone transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`absolute h-px w-6 bg-bone transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </div>

      <div className={`absolute inset-x-0 top-full z-40 h-[calc(100svh-4.5rem)] overflow-y-auto px-6 pb-12 pt-8 transition-all duration-300 md:hidden ${open ? "visible pointer-events-auto translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-4 opacity-0"}`}>
        <div className="absolute inset-0 bg-jade-deep" aria-hidden />
        <nav className="relative z-10 flex flex-col" aria-label="Mobile navigation">
          {mobileLinks.map((link) => <Link key={link.href} href={link.href} className="border-b border-bone/12 py-3 font-display text-xl text-bone" onClick={() => setOpen(false)}>{link.label}</Link>)}
          <div className="mt-6"><LanguageSwitcher locale={locale} label={dict.language.label} /></div>
          <Link href={`${base}/contact`} className="mt-6 inline-flex min-h-12 w-fit items-center bg-bronze-bright px-6 py-3 text-sm font-semibold text-jade-deep" onClick={() => setOpen(false)}>{nav.cta}</Link>
        </nav>
      </div>
    </header>
  );
}
