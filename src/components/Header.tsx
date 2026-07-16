"use client";

import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#story", label: dict.nav.story },
    { href: "#experiences", label: dict.nav.experiences },
    { href: "#journeys", label: dict.nav.journeys },
    { href: "#why", label: dict.nav.why },
    { href: "#contact", label: dict.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-jade-deep/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl tracking-wide text-bone sm:text-2xl"
          onClick={() => setOpen(false)}
        >
          {dict.brand.name}
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-bone/80 transition-colors hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher locale={locale} label={dict.language.label} />
          <a
            href="#contact"
            className="border border-bone/35 px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase text-bone transition-colors hover:border-bone hover:bg-bone/10"
          >
            {dict.nav.cta}
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
          aria-expanded={open}
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span
            className={`absolute h-px w-5 bg-bone transition-all duration-300 ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-px w-5 bg-bone transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-px w-5 bg-bone transition-all duration-300 ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-jade-deep transition-opacity duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col justify-center gap-8 px-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-3xl text-bone"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <LanguageSwitcher locale={locale} label={dict.language.label} />
          </div>
          <a
            href="#contact"
            className="mt-2 inline-block w-fit border border-bone/40 px-5 py-3 text-sm tracking-[0.12em] uppercase text-bone"
            onClick={() => setOpen(false)}
          >
            {dict.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
