import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { getDictionary, getExperience } from "@/i18n/dictionaries";
import { experienceImages } from "@/lib/experiences";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  const slugs = getDictionary("en").experiences.items.map((item) => item.slug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const experience = getExperience(locale, slug);
  if (!experience) return {};
  return { title: `${experience.title} | SUYU`, description: experience.summary };
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const experience = getExperience(raw, slug);
  if (!experience) notFound();

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main>
        <section className="relative flex min-h-[82svh] items-end overflow-hidden bg-jade-deep pt-32 text-bone">
          <Image src={experienceImages[experience.slug]} alt={experience.alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-jade-deep/70 to-jade-deep/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-jade-deep/90 via-transparent to-ink/20" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
            <Link href={`/${raw}/experiences`} className="text-xs font-semibold tracking-[0.16em] uppercase text-bronze-bright">← {dict.common.backToExperiences}</Link>
            <p className="mt-8 text-xs font-semibold tracking-[0.2em] uppercase text-bone/65">{dict.experienceDetail.eyebrow}</p>
            <h1 className="mt-4 max-w-5xl font-display text-5xl leading-[1.05] sm:text-7xl">{experience.title}</h1>
            <p className="mt-4 max-w-3xl font-display text-2xl leading-snug text-mist sm:text-3xl">{experience.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 border-t border-bone/20 pt-5 text-xs font-semibold tracking-[0.13em] uppercase text-bone/80 sm:flex-row sm:items-center sm:gap-5">
              <span>{experience.duration}</span>
              <span className="hidden text-bone/30 sm:inline">|</span>
              <span>{experience.category}</span>
              <span className="hidden text-bone/30 sm:inline">|</span>
              <span>{experience.route}</span>
            </div>
          </div>
        </section>

        <section className="bg-fog py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze">{dict.experienceDetail.overview}</p>
              <p className="mt-5 font-display text-3xl leading-relaxed text-ink sm:text-4xl">{experience.intro}</p>
              <div className="mt-10 border-t border-jade/15 pt-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-bronze">{dict.common.perfectFor}</p>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {experience.perfectFor.map((item) => (
                    <li key={item} className="border border-jade/15 bg-bone px-4 py-2.5 text-sm text-ink-soft">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:col-start-8" delay={1}>
              <div className="bg-bone p-8 shadow-[0_16px_50px_rgba(16,25,22,0.07)] sm:p-10">
                <h2 className="font-display text-3xl text-ink">{dict.common.highlights}</h2>
                <ul className="mt-7 space-y-5">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-4 border-t border-jade/12 pt-5 text-sm leading-7 text-ink-soft">
                      <span className="text-bronze">✓</span>{highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-bone py-20 sm:py-28">
          <Reveal className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze">{dict.common.whyThisJourney}</p>
            <p className="mx-auto mt-7 max-w-4xl font-display text-3xl leading-relaxed text-ink sm:text-5xl">{experience.whyThisJourney}</p>
          </Reveal>
        </section>

        <section className="bg-fog py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="grid gap-6 border-b border-jade/15 pb-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze">{dict.experienceDetail.route}</p>
                <h2 className="mt-4 font-display text-4xl text-ink sm:text-5xl">{dict.common.journeyAtGlance}</h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-ink-soft lg:col-span-5">{dict.experienceDetail.journeyIntro}</p>
            </Reveal>
            <div className="mt-4">
              {experience.journey.map((step, index) => (
                <Reveal key={`${step.label}-${step.title}`} delay={(index % 3) as 0 | 1 | 2 | 3} className="grid gap-4 border-b border-jade/15 py-8 sm:grid-cols-[130px_1fr] lg:grid-cols-[160px_320px_1fr] lg:items-start">
                  <p className="text-xs font-semibold tracking-[0.16em] uppercase text-bronze">{step.label}</p>
                  <h3 className="font-display text-2xl text-ink sm:text-3xl">{step.title}</h3>
                  <p className="max-w-2xl text-sm leading-7 text-ink-soft sm:text-base sm:leading-8">{step.copy}</p>
                </Reveal>
              ))}
            </div>
            {experience.note ? <p className="mt-8 max-w-4xl border-l-2 border-bronze pl-5 text-xs leading-6 text-ink-soft">{experience.note}</p> : null}
          </div>
        </section>

        <section className="bg-jade-deep py-20 text-bone sm:py-24">
          <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <h2 className="font-display text-4xl sm:text-5xl">{dict.experienceDetail.tailoredTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-mist">{dict.experienceDetail.tailoredCopy}</p>
            <a href={`mailto:${dict.contactHome.general}?subject=${encodeURIComponent(experience.title)}`} className="mt-8 inline-flex bg-bronze-bright px-7 py-4 text-sm font-semibold text-jade-deep hover:bg-bone">{dict.common.enquire}<span className="ml-3">↗</span></a>
          </Reveal>
        </section>
      </main>
      <Footer locale={raw} dict={dict} />
    </>
  );
}
