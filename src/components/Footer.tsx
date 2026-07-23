import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  return (
    <footer className="bg-ink text-mist/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:py-18">
        <div className="lg:col-span-2">
          <Link href={base} className="font-display text-3xl text-bone">{dict.brand.name}</Link>
          <p className="mt-4 max-w-sm text-sm leading-7">{dict.footer.tagline}</p>
          <p className="mt-6 text-xs font-medium tracking-[0.18em] uppercase text-bronze-bright">{dict.brand.location}</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bone">{dict.footer.explore}</p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link href={`${base}/experiences`} className="hover:text-bone">{dict.nav.experiences}</Link>
            <Link href={`${base}/partners`} className="hover:text-bone">{dict.nav.partners}</Link>
            <Link href={`${base}/about`} className="hover:text-bone">{dict.nav.about}</Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bone">{dict.footer.connect}</p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <a href={`mailto:${dict.contactHome.general}`} className="hover:text-bone">{dict.contactHome.general}</a>
            <a href={`mailto:${dict.contactHome.partnerships}`} className="hover:text-bone">{dict.contactHome.partnerships}</a>
            <Link href={`${base}/contact`} className="hover:text-bone">{dict.nav.contact}</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {dict.footer.copyright}</p>
          <p>{dict.brand.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
