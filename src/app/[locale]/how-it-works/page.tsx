import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteContent } from "@/lib/site-content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const content = getSiteContent(locale).processPage;
  return { title: content.metaTitle, description: content.metaDescription };
}

export default async function HowItWorksPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const content = getSiteContent(raw).processPage;

  return (
    <><Header locale={raw} dict={dict} /><main>
      <PageHero eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} image="/images/qingcheng-bamboo-gate.jpg" imageAlt={raw === "zh" ? "青城山竹林之间通往山中的传统入口" : "A traditional gateway through the bamboo forest at Qingcheng Mountain"} />
      <section className="bg-bone py-16 sm:py-20"><Reveal className="mx-auto max-w-3xl px-5 text-center text-lg leading-8 text-ink-soft sm:px-8">{content.intro}</Reveal></section>
      <section className="bg-fog py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {content.steps.map((step, index) => (
            <Reveal key={step.title} delay={(index % 3) as 0 | 1 | 2 | 3}>
              <article className="grid gap-5 border-t border-jade/20 py-9 sm:grid-cols-[7rem_1fr] sm:gap-10 sm:py-12">
                <p className="font-display text-4xl text-bronze">0{index + 1}</p>
                <div><h2 className="font-display text-3xl text-ink sm:text-4xl">{step.title}</h2><p className="mt-4 max-w-2xl text-base leading-8 text-ink-soft">{step.copy}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-jade-deep py-20 text-bone sm:py-24"><Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8"><h2 className="font-display text-4xl sm:text-6xl">{content.promiseTitle}</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-mist">{content.promiseCopy}</p><Link href={`/${raw}/contact`} className="mt-8 inline-flex min-h-12 items-center bg-bronze-bright px-7 py-3.5 text-sm font-semibold text-jade-deep hover:bg-bone">{content.cta}<span className="ml-3">→</span></Link></Reveal></section>
    </main><Footer locale={raw} dict={dict} /></>
  );
}
