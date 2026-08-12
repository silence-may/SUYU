import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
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
  return { title: locale === "zh" ? "联系序游｜规划中国旅程" : "Contact SUYU | Plan Your China Journey", description: getDictionary(locale).contactPage.metaDescription };
}

export default async function ContactPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const form = getSiteContent(raw).contactForm;
  const whatsappHref = `https://wa.me/8615223091428?text=${encodeURIComponent(dict.contactHome.whatsappMessage)}`;
  const labels = raw === "zh" ? { email: "电子邮箱", whatsapp: "WhatsApp", location: "所在地" } : { email: "Email", whatsapp: "WhatsApp", location: "Location" };
  return (
    <><Header locale={raw} dict={dict} /><main>
      <PageHero eyebrow={dict.contactPage.eyebrow} title={dict.contactPage.title} subtitle={dict.contactPage.subtitle} image="/images/chengdu-anshun-night-close.jpg" imageAlt={raw === "zh" ? "成都安顺廊桥夜景" : "Anshun Bridge illuminated at night in Chengdu"} />
      <section className="bg-fog py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7"><p className="text-xs font-semibold uppercase text-bronze">{form.eyebrow}</p><h2 className="mt-4 font-display text-4xl text-ink sm:text-6xl">{form.title}</h2><p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft">{form.copy}</p><ContactForm locale={raw} email={dict.contactHome.general} /></Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9" delay={1}><div className="border-t border-jade/20"><div className="border-b border-jade/20 py-6"><p className="text-xs font-semibold uppercase text-bronze">{labels.email}</p><a href={`mailto:${dict.contactHome.general}`} className="mt-3 block break-all text-base font-semibold text-jade">{dict.contactHome.general}</a></div><div className="border-b border-jade/20 py-6"><p className="text-xs font-semibold uppercase text-bronze">{labels.whatsapp}</p><a href={whatsappHref} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-12 items-center bg-jade-deep px-6 py-3 text-sm font-semibold text-bone hover:bg-jade">{dict.contactHome.whatsapp}<span className="ml-3">→</span></a></div><div className="border-b border-jade/20 py-6"><p className="text-xs font-semibold uppercase text-bronze">{labels.location}</p><p className="mt-3 text-base font-semibold text-ink">{dict.contactHome.location}</p></div></div></Reveal>
      </div></section>
    </main><Footer locale={raw} dict={dict} /></>
  );
}
