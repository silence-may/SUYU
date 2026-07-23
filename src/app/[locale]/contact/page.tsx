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
  return { title: dict.contactPage.metaTitle, description: dict.contactPage.metaDescription };
}

export default async function ContactPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const labels = raw === "zh"
    ? { website: "网站", general: "一般咨询", partnership: "商务合作", location: "所在地", whatsapp: "WhatsApp" }
    : { website: "Website", general: "General Inquiry", partnership: "Partnerships", location: "Location", whatsapp: "WhatsApp" };
  const whatsappHref = `https://wa.me/8615223091428?text=${encodeURIComponent(dict.contactHome.whatsappMessage)}`;

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main>
        <PageHero eyebrow={dict.contactPage.eyebrow} title={dict.contactPage.title} subtitle={dict.contactPage.subtitle} image="/images/contact.jpg" imageAlt={dict.contactHome.imageAlt} />
        <section className="bg-fog py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-3">
            <Reveal>
              <article className="h-full bg-bone p-8 shadow-[0_16px_50px_rgba(16,25,22,0.06)] sm:p-10">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze">01</p>
                <h2 className="mt-6 font-display text-3xl text-ink">{dict.contactPage.travelerTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-ink-soft">{dict.contactPage.travelerCopy}</p>
                <a href={`mailto:${dict.contactHome.general}`} className="mt-8 inline-flex items-center text-sm font-semibold text-jade">{dict.contactHome.general}<span className="ml-2">↗</span></a>
              </article>
            </Reveal>
            <Reveal delay={1}>
              <article className="h-full bg-jade-deep p-8 text-bone shadow-[0_16px_50px_rgba(16,25,22,0.12)] sm:p-10">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze-bright">02</p>
                <h2 className="mt-6 font-display text-3xl">{dict.contactPage.partnerTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-mist">{dict.contactPage.partnerCopy}</p>
                <a href={`mailto:${dict.contactHome.partnerships}`} className="mt-8 inline-flex items-center text-sm font-semibold text-bronze-bright">{dict.contactHome.partnerships}<span className="ml-2">↗</span></a>
              </article>
            </Reveal>
            <Reveal delay={2}>
              <article className="h-full bg-bone p-8 shadow-[0_16px_50px_rgba(16,25,22,0.06)] sm:p-10">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze">03</p>
                <h2 className="mt-6 font-display text-3xl text-ink">{dict.contactPage.locationTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-ink-soft">{dict.contactHome.location}</p>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center text-sm font-semibold text-jade">{dict.contactHome.whatsapp}<span className="ml-2">↗</span></a>
              </article>
            </Reveal>
          </div>
        </section>

        <section className="bg-bone py-20 sm:py-24">
          <div className="mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <h2 className="font-display text-4xl text-ink sm:text-5xl">{dict.contactHome.title}</h2>
              <p className="mt-5 text-base leading-8 text-ink-soft">{dict.contactPage.responseNote}</p>
            </Reveal>
            <Reveal delay={1}>
              <dl className="space-y-5 text-sm">
                <div className="flex flex-col gap-2 border-t border-jade/15 pt-5 sm:flex-row sm:justify-between"><dt className="text-ink-soft">{labels.website}</dt><dd className="font-medium text-ink">{dict.contactHome.website}</dd></div>
                <div className="flex flex-col gap-2 border-t border-jade/15 pt-5 sm:flex-row sm:justify-between"><dt className="text-ink-soft">{labels.general}</dt><dd><a href={`mailto:${dict.contactHome.general}`} className="font-medium text-jade">{dict.contactHome.general}</a></dd></div>
                <div className="flex flex-col gap-2 border-t border-jade/15 pt-5 sm:flex-row sm:justify-between"><dt className="text-ink-soft">{labels.partnership}</dt><dd><a href={`mailto:${dict.contactHome.partnerships}`} className="font-medium text-jade">{dict.contactHome.partnerships}</a></dd></div>
                <div className="flex flex-col gap-2 border-t border-jade/15 pt-5 sm:flex-row sm:justify-between"><dt className="text-ink-soft">{labels.location}</dt><dd className="font-medium text-ink">{dict.contactHome.location}</dd></div>
                <div className="flex flex-col gap-2 border-t border-jade/15 pt-5 sm:flex-row sm:justify-between"><dt className="text-ink-soft">{labels.whatsapp}</dt><dd><a href={whatsappHref} target="_blank" rel="noreferrer" className="font-medium text-jade">{dict.contactHome.whatsapp}</a></dd></div>
              </dl>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer locale={raw} dict={dict} />
    </>
  );
}
