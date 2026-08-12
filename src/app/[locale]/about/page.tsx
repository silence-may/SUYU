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
import { getSiteContent } from "@/lib/site-content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const content = getSiteContent(locale).aboutPage;
  return { title: content.metaTitle, description: content.metaDescription };
}

export default async function AboutPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const content = getSiteContent(raw).aboutPage;
  return (
    <><Header locale={raw} dict={dict} /><main>
      <PageHero eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} image="/images/chengdu-fog-skyline.jpg" imageAlt={raw === "zh" ? "晨雾中的成都现代城市天际线" : "Chengdu's contemporary skyline through atmospheric morning mist"} />
      <section className="bg-bone py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20"><Reveal><p className="text-xs font-semibold uppercase text-bronze">01</p><h2 className="mt-5 font-display text-4xl text-ink sm:text-5xl">{content.whoTitle}</h2><p className="mt-5 text-base leading-8 text-ink-soft sm:text-lg">{content.whoCopy}</p></Reveal><Reveal delay={1}><p className="text-xs font-semibold uppercase text-bronze">02</p><h2 className="mt-5 font-display text-4xl text-ink sm:text-5xl">{content.missionTitle}</h2><p className="mt-5 text-base leading-8 text-ink-soft sm:text-lg">{content.missionCopy}</p></Reveal></div></section>
      <section className="bg-jade-deep py-20 text-bone sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center"><Reveal className="lg:col-span-5"><div className="relative aspect-[4/5] overflow-hidden"><Image src="/images/dujiangyan-garden.jpg" alt={raw === "zh" ? "成都近郊都江堰的传统园林与亭阁" : "A traditional garden and pavilion in Dujiangyan near Chengdu"} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" /></div></Reveal><div className="lg:col-span-6 lg:col-start-7"><Reveal><p className="text-xs font-semibold uppercase text-bronze-bright">{content.chengduEyebrow}</p><h2 className="mt-4 font-display text-4xl sm:text-6xl">{content.chengduTitle}</h2><p className="mt-5 text-base leading-8 text-mist">{content.chengduCopy}</p></Reveal><div className="mt-8 grid gap-x-8 sm:grid-cols-2">{content.chengduItems.map((item, index) => <Reveal key={item.title} delay={(index % 3) as 0 | 1 | 2 | 3}><article className="border-t border-bone/20 py-5"><h3 className="font-display text-2xl">{item.title}</h3><p className="mt-2 text-sm leading-7 text-mist">{item.copy}</p></article></Reveal>)}</div></div></div></section>
      <section className="bg-fog py-20 sm:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8"><Reveal><h2 className="font-display text-4xl text-ink sm:text-6xl">{content.valuesTitle}</h2></Reveal><div className="mt-12 grid gap-8 md:grid-cols-3">{content.values.map((item, index) => <Reveal key={item.title} delay={(index + 1) as 1 | 2 | 3}><article className="border-t border-jade/20 pt-6"><p className="text-xs font-semibold text-bronze">0{index + 1}</p><h3 className="mt-5 font-display text-3xl text-ink">{item.title}</h3><p className="mt-3 text-sm leading-7 text-ink-soft">{item.copy}</p></article></Reveal>)}</div></div></section>
      <section className="bg-bone py-20 text-center sm:py-24"><Reveal className="mx-auto max-w-4xl px-5 sm:px-8"><p className="font-display text-4xl leading-tight text-ink sm:text-6xl">{content.closing}</p><Link href={`/${raw}/contact`} className="mt-8 inline-flex min-h-12 items-center bg-jade-deep px-7 py-3.5 text-sm font-semibold text-bone hover:bg-jade">{getSiteContent(raw).nav.cta}<span className="ml-3">→</span></Link></Reveal></section>
    </main><Footer locale={raw} dict={dict} /></>
  );
}
