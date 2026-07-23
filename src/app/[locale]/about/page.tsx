import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(locale);
  return { title: dict.aboutPage.metaTitle, description: dict.aboutPage.metaDescription };
}

export default async function AboutPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main>
        <PageHero eyebrow={dict.aboutPage.eyebrow} title={dict.aboutPage.title} subtitle={dict.aboutPage.subtitle} image="/images/contact.jpg" imageAlt={dict.contactHome.imageAlt} />
        <section className="bg-fog py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src="/images/food.jpg" alt={dict.aboutPage.storyTitle} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={1}>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze">{dict.aboutPage.storyEyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-ink sm:text-6xl">{dict.aboutPage.storyTitle}</h2>
              <div className="mt-7 space-y-5 text-base leading-8 text-ink-soft sm:text-lg">
                {dict.aboutPage.storyParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-jade-deep py-20 text-bone sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal><h2 className="font-display text-4xl sm:text-6xl">{dict.aboutPage.meaningTitle}</h2></Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {dict.aboutPage.meaningItems.map((item, index) => (
                <Reveal key={item.title} delay={(index + 1) as 1 | 2}>
                  <article className="border border-bone/15 bg-bone/5 p-8 sm:p-10">
                    <h3 className="font-display text-4xl text-bronze-bright">{item.title}</h3>
                    <p className="mt-5 max-w-lg text-base leading-8 text-mist">{item.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bone py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze">{dict.aboutPage.approachEyebrow}</p>
              <h2 className="mt-4 max-w-3xl font-display text-4xl text-ink sm:text-6xl">{dict.aboutPage.approachTitle}</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {dict.aboutPage.approachItems.map((item, index) => (
                <Reveal key={item.title} delay={(index + 1) as 1 | 2 | 3}>
                  <article className="border-t border-jade/20 pt-7">
                    <p className="text-xs font-semibold text-bronze">0{index + 1}</p>
                    <h3 className="mt-5 font-display text-3xl text-ink">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-ink-soft">{item.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-fog py-20 text-center sm:py-24">
          <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
            <p className="font-display text-4xl leading-tight text-ink sm:text-6xl">{dict.aboutPage.closing}</p>
            <Link href={`/${raw}/contact`} className="mt-8 inline-flex bg-jade-deep px-7 py-4 text-sm font-semibold text-bone hover:bg-jade">{dict.nav.cta}<span className="ml-3">↗</span></Link>
          </Reveal>
        </section>
      </main>
      <Footer locale={raw} dict={dict} />
    </>
  );
}
