import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="top" className="relative flex min-h-[92svh] items-end overflow-hidden bg-jade-deep">
      <Image src="/images/hero.jpg" alt={dict.hero.imageAlt} fill priority sizes="100vw" className="animate-hero-drift object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-jade-deep/70 to-jade-deep/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-jade-deep/85 via-transparent to-ink/25" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-18 pt-36 sm:px-8 sm:pb-24 lg:pb-28">
        <p className="animate-fade-up text-xs font-semibold tracking-[0.22em] uppercase text-bronze-bright">{dict.hero.eyebrow}</p>
        <h1 className="animate-fade-up mt-5 max-w-4xl font-display text-5xl leading-[0.98] tracking-[-0.03em] text-bone sm:text-7xl lg:text-[6.6rem]" style={{ animationDelay: "0.12s" }}>{dict.hero.headline}</h1>
        <p className="animate-fade-up mt-7 max-w-2xl text-base leading-7 text-mist sm:text-lg sm:leading-8" style={{ animationDelay: "0.25s" }}>{dict.hero.subtitle}</p>
        <div className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.38s" }}>
          <Link href={`/${locale}/experiences`} className="inline-flex items-center justify-center bg-bronze-bright px-7 py-4 text-sm font-semibold text-jade-deep transition-colors hover:bg-bone">{dict.hero.ctaPrimary}<span aria-hidden className="ml-3">↗</span></Link>
          <Link href={`/${locale}/partners`} className="inline-flex items-center justify-center border border-bone/40 bg-bone/5 px-7 py-4 text-sm font-semibold text-bone backdrop-blur-sm transition-colors hover:border-bone hover:bg-bone/12">{dict.hero.ctaSecondary}</Link>
        </div>
      </div>
      <div className="absolute bottom-6 right-8 hidden text-[10px] font-medium tracking-[0.2em] uppercase text-bone/55 sm:block">{dict.brand.location}</div>
    </section>
  );
}
