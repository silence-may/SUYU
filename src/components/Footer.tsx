import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getSiteContent } from "@/lib/site-content";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  const nav = getSiteContent(locale).nav;
  const serviceLinks = [
    [`${base}/services`, nav.services],
    [`${base}/private-journeys`, nav.privateJourneys],
    [`${base}/health-concierge`, nav.health],
    [`${base}/concierge`, nav.concierge],
  ];
  const companyLinks = [
    [`${base}/experiences`, nav.experiences],
    [`${base}/how-it-works`, nav.process],
    [`${base}/faq`, nav.faq],
    [`${base}/about`, nav.about],
  ];

  return (
    <footer className="bg-ink text-mist/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:py-18">
        <div className="lg:col-span-2">
          <Link href={base} className="font-display text-3xl font-semibold text-bone">SUYU</Link>
          <p className="mt-3 text-sm font-medium text-bronze-bright">China Health & Lifestyle Concierge</p>
          <p className="mt-4 max-w-sm text-sm leading-7">{locale === "zh" ? "为国际宾客提供私人中国旅程、健康体验与个性化礼宾支持。" : "Private China journeys, health experiences, and personal concierge support for international guests."}</p>
          <p className="mt-6 text-xs font-medium text-bone/55">Chengdu · China</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-bone">{locale === "zh" ? "服务" : "Services"}</p>
          <div className="mt-5 flex flex-col gap-3 text-sm">{serviceLinks.map(([href, label]) => <Link key={href} href={href} className="hover:text-bone">{label}</Link>)}</div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-bone">{locale === "zh" ? "了解序游" : "Discover SUYU"}</p>
          <div className="mt-5 flex flex-col gap-3 text-sm">{companyLinks.map(([href, label]) => <Link key={href} href={href} className="hover:text-bone">{label}</Link>)}</div>
        </div>
      </div>
      <div className="border-t border-bone/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {dict.footer.copyright}</p>
          <div className="flex gap-5"><a href={`mailto:${dict.contactHome.general}`} className="hover:text-bone">{dict.contactHome.general}</a><Link href={`${base}/contact`} className="hover:text-bone">{nav.contact}</Link></div>
        </div>
      </div>
    </footer>
  );
}
