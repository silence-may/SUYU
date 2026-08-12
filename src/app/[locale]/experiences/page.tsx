import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExperienceCard } from "@/components/ExperienceCard";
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
  return { title: dict.experiencesPage.metaTitle, description: dict.experiencesPage.metaDescription };
}

export default async function ExperiencesPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main>
        <PageHero eyebrow={dict.experiencesPage.eyebrow} title={dict.experiencesPage.title} subtitle={dict.experiencesPage.subtitle} image="/images/dujiangyan-suspension-bridge.jpg" imageAlt={raw === "zh" ? "成都近郊都江堰的悬索桥与传统建筑" : "A suspension bridge and traditional architecture in Dujiangyan near Chengdu"} />
        <section className="bg-fog py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2 lg:gap-8">
            {dict.experiences.items.map((experience, index) => (
              <Reveal key={experience.slug} delay={(index % 3) as 0 | 1 | 2 | 3}>
                <ExperienceCard experience={experience} locale={raw} dict={dict} index={index} />
              </Reveal>
            ))}
          </div>
        </section>
        <section className="bg-bone py-20 sm:py-24">
          <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <h2 className="font-display text-4xl text-ink sm:text-5xl">{dict.experiencesPage.noteTitle}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-soft">{dict.experiencesPage.noteCopy}</p>
            <Link href={`/${raw}/contact`} className="mt-8 inline-flex bg-jade-deep px-7 py-4 text-sm font-semibold text-bone hover:bg-jade">{dict.experiencesPage.noteCta}<span className="ml-3">↗</span></Link>
          </Reveal>
        </section>
      </main>
      <Footer locale={raw} dict={dict} />
    </>
  );
}
