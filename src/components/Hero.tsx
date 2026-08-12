import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getSiteContent } from "@/lib/site-content";

export function Hero({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale).home.hero;

  return (
    <section id="top" className="relative flex min-h-[88svh] items-end overflow-hidden bg-jade-deep text-bone">
      <Image
        src="/images/chengdu-skyline-mountains.jpg"
        alt={content.imageAlt}
        fill
        priority
        loading="eager"
        sizes="100vw"
        className="animate-hero-drift object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,25,21,0.92)_0%,rgba(20,53,43,0.72)_48%,rgba(20,53,43,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,25,21,0.88)_0%,transparent_60%,rgba(12,25,21,0.36)_100%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20 lg:pb-24">
        <div className="max-w-4xl">
          <p className="animate-fade-up text-xs font-semibold uppercase text-bronze-bright">{content.eyebrow}</p>
          <h1 className="animate-fade-up mt-5 max-w-4xl font-display text-5xl leading-[1.02] text-bone sm:text-7xl lg:text-8xl" style={{ animationDelay: "0.12s" }}>
            {content.title}
          </h1>
          <p className="animate-fade-up mt-6 max-w-2xl text-base leading-8 text-mist sm:text-lg" style={{ animationDelay: "0.24s" }}>
            {content.subtitle}
          </p>
          <div className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.36s" }}>
            <Link href={`/${locale}/contact`} className="inline-flex min-h-12 items-center justify-center bg-bronze-bright px-7 py-3.5 text-sm font-semibold text-jade-deep transition-colors hover:bg-bone">
              {content.primary}<span className="ml-3" aria-hidden>→</span>
            </Link>
            <Link href={`/${locale}/services`} className="inline-flex min-h-12 items-center justify-center border border-bone/45 bg-ink/15 px-7 py-3.5 text-sm font-semibold text-bone backdrop-blur-sm transition-colors hover:border-bone hover:bg-bone/10">
              {content.secondary}
            </Link>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-bone/20 pt-4 text-xs text-bone/65">
          <span>SUYU · Chengdu, China</span>
          <a href="#beyond-tourism" className="hidden items-center gap-3 hover:text-bone sm:flex">
            {locale === "zh" ? "向下探索" : "Discover more"}<span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
