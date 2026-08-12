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
  const content = getSiteContent(locale).faqPage;
  return { title: content.metaTitle, description: content.metaDescription };
}

export default async function FaqPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const content = getSiteContent(raw).faqPage;
  return (
    <><Header locale={raw} dict={dict} /><main>
      <PageHero eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} image="/images/chengdu-peoples-park-teahouse.jpg" imageAlt={raw === "zh" ? "成都人民公园茶馆" : "A traditional teahouse in Chengdu People's Park"} />
      <section className="bg-fog py-20 sm:py-28">
        <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="border-t border-jade/20">{content.items.map((item, index) => <details key={item.title} className="group border-b border-jade/20 py-6"><summary className="flex cursor-pointer list-none items-start gap-5 marker:content-none"><span className="mt-1 text-xs font-semibold text-bronze">0{index + 1}</span><span className="flex-1 font-display text-xl leading-snug text-ink sm:text-2xl">{item.title}</span><span className="text-2xl text-bronze transition-transform group-open:rotate-45" aria-hidden>+</span></summary><p className="ml-10 max-w-2xl pt-4 text-sm leading-7 text-ink-soft sm:text-base sm:leading-8">{item.copy}</p></details>)}</div>
        </Reveal>
      </section>
      <section className="bg-bone py-20 text-center sm:py-24"><Reveal className="mx-auto max-w-3xl px-5 sm:px-8"><h2 className="font-display text-4xl text-ink sm:text-5xl">{content.ctaTitle}</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-soft">{content.ctaCopy}</p><Link href={`/${raw}/contact`} className="mt-8 inline-flex min-h-12 items-center bg-jade-deep px-7 py-3.5 text-sm font-semibold text-bone hover:bg-jade">{content.cta}<span className="ml-3">→</span></Link></Reveal></section>
    </main><Footer locale={raw} dict={dict} /></>
  );
}
