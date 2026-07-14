"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();

  const hrefFor = (next: Locale) => {
    const segments = pathname.split("/");
    segments[1] = next;
    return segments.join("/") || `/${next}`;
  };

  return (
    <div
      className="flex items-center gap-1"
      role="group"
      aria-label={label}
    >
      {locales.map((item) => {
        const active = item === locale;
        return (
          <Link
            key={item}
            href={hrefFor(item)}
            hrefLang={item}
            className={`px-2 py-1 text-xs tracking-[0.12em] uppercase transition-colors ${
              active
                ? "text-bone"
                : "text-bone/45 hover:text-bone/80"
            }`}
            aria-current={active ? "page" : undefined}
          >
            {localeNames[item]}
          </Link>
        );
      })}
    </div>
  );
}
