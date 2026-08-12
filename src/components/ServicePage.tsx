import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServicePageContent } from "@/lib/site-content";

export function ServicePage({ locale, dict, content }: { locale: Locale; dict: Dictionary; content: ServicePageContent }) {
  const base = `/${locale}`;

  return (
    <>
      <Header locale={locale} dict={dict} />
      <main>
        <PageHero eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} image={content.image} imageAlt={content.imageAlt} />

        <section className="bg-bone py-20 sm:py-24">
          <Reveal className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-6xl lg:col-span-7">{content.introTitle}</h2>
            <p className="border-l-2 border-bronze-bright pl-6 text-base leading-8 text-ink-soft lg:col-span-4 lg:col-start-9">{content.introCopy}</p>
          </Reveal>
        </section>

        <section className="bg-fog">
          {content.sections.map((section, index) => (
            <article key={section.title} className="border-t border-jade/10 py-16 sm:py-20">
              <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
                <Reveal className={`${index % 2 === 1 ? "lg:col-start-7" : ""} lg:col-span-6`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={section.image!} alt={section.alt!} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                    <span className="absolute bottom-5 left-5 bg-jade-deep/90 px-3 py-2 text-xs font-semibold text-bone">0{index + 1}</span>
                  </div>
                </Reveal>
                <Reveal className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8"} lg:col-span-5`} delay={1}>
                  <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{section.title}</h2>
                  <p className="mt-5 text-base leading-8 text-ink-soft">{section.copy}</p>
                  {section.bullets ? (
                    <ul className="mt-7 border-t border-jade/15">
                      {section.bullets.map((bullet) => <li key={bullet} className="flex items-center gap-4 border-b border-jade/15 py-4 text-sm font-medium text-ink"><span className="text-bronze" aria-hidden>✓</span>{bullet}</li>)}
                    </ul>
                  ) : null}
                  {section.href ? <Link href={`${base}${section.href}`} className="mt-7 inline-flex items-center border-b border-jade pb-1 text-sm font-semibold text-jade">{locale === "zh" ? "深入了解" : "Learn more"}<span className="ml-2">→</span></Link> : null}
                </Reveal>
              </div>
            </article>
          ))}
        </section>

        {content.note ? (
          <section className="bg-bone py-10">
            <p className="mx-auto max-w-5xl px-5 text-center text-sm leading-7 text-ink-soft sm:px-8">{content.note}</p>
          </section>
        ) : null}

        <section className="bg-jade-deep py-20 text-bone sm:py-24">
          <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">{content.ctaTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-mist">{content.ctaCopy}</p>
            <Link href={`${base}/contact`} className="mt-8 inline-flex min-h-12 items-center bg-bronze-bright px-7 py-3.5 text-sm font-semibold text-jade-deep hover:bg-bone">{content.ctaLabel}<span className="ml-3">→</span></Link>
          </Reveal>
        </section>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
