import type { Metadata } from "next";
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
  return { title: dict.partnersPage.metaTitle, description: dict.partnersPage.metaDescription };
}

export default async function PartnersPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const mailto = `mailto:${dict.contactHome.partnerships}?subject=${encodeURIComponent(raw === "zh" ? "序游商务合作咨询" : "SUYU Partnership Inquiry")}`;

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main>
        <PageHero eyebrow={dict.partnersPage.eyebrow} title={dict.partnersPage.title} subtitle={dict.partnersPage.subtitle} image="/images/chengdu-anshun-night-wide.jpg" imageAlt={raw === "zh" ? "成都安顺廊桥与锦江城市夜景" : "Anshun Bridge and the Jinjiang riverside at night in Chengdu"}>
          <a href={mailto} className="inline-flex bg-bronze-bright px-7 py-4 text-sm font-semibold text-jade-deep hover:bg-bone">{dict.partnersPage.cta}<span className="ml-3">↗</span></a>
        </PageHero>

        <section className="bg-fog py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-6">
              <h2 className="font-display text-4xl leading-tight text-ink sm:text-6xl">{dict.partnersPage.introTitle}</h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:col-start-8" delay={1}>
              <p className="text-base leading-8 text-ink-soft sm:text-lg">{dict.partnersPage.introCopy}</p>
              <a href={mailto} className="mt-7 inline-flex items-center text-sm font-semibold text-jade">{dict.contactHome.partnerships}<span className="ml-2">→</span></a>
            </Reveal>
          </div>
        </section>

        <section className="bg-bone py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze">{dict.partnersPage.servicesEyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-ink sm:text-6xl">{dict.partnersPage.servicesTitle}</h2>
            </Reveal>
            <div className="mt-12 grid gap-px overflow-hidden border border-jade/10 bg-jade/10 md:grid-cols-2 lg:grid-cols-3">
              {dict.partnersPage.services.map((service, index) => (
                <Reveal key={service.title} delay={(index % 3) as 0 | 1 | 2 | 3} className="h-full">
                  <article className="h-full bg-fog p-8 sm:p-9">
                    <p className="font-display text-4xl text-bronze-bright">0{index + 1}</p>
                    <h3 className="mt-7 font-display text-3xl text-ink">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-ink-soft">{service.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-jade-deep py-20 text-bone sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze-bright">{dict.partnersPage.collaborationEyebrow}</p>
              <h2 className="mt-4 font-display text-4xl sm:text-6xl">{dict.partnersPage.collaborationTitle}</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {dict.partnersPage.collaboration.map((step, index) => (
                <Reveal key={step.title} delay={(index + 1) as 1 | 2 | 3}>
                  <article className="border-t border-bone/20 pt-7">
                    <p className="text-xs text-bronze-bright">0{index + 1}</p>
                    <h3 className="mt-5 font-display text-3xl">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-mist">{step.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-fog py-20 sm:py-24">
          <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <h2 className="font-display text-4xl leading-tight text-ink sm:text-5xl">{dict.partnersPage.closingTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-soft">{dict.partnersPage.closingCopy}</p>
            <a href={mailto} className="mt-8 inline-flex bg-jade-deep px-7 py-4 text-sm font-semibold text-bone hover:bg-jade">{dict.partnersPage.cta}<span className="ml-3">↗</span></a>
          </Reveal>
        </section>
      </main>
      <Footer locale={raw} dict={dict} />
    </>
  );
}
