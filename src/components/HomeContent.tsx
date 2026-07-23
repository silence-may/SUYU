import Image from "next/image";
import Link from "next/link";
import { ExperienceCard } from "@/components/ExperienceCard";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-xs font-semibold tracking-[0.2em] uppercase ${light ? "text-bronze-bright" : "text-bronze"}`}>{children}</p>;
}

export function HomeContent({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const whatsappHref = `https://wa.me/8615223091428?text=${encodeURIComponent(dict.contactHome.whatsappMessage)}`;
  const contactLabels = locale === "zh"
    ? { website: "网站", general: "一般咨询", partnerships: "商务合作", location: "所在地" }
    : { website: "Website", general: "General Inquiry", partnerships: "Partnerships", location: "Location" };

  return (
    <>
      <section className="bg-fog py-22 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <Eyebrow>{dict.whySuyu.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{dict.whySuyu.title}</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">{dict.whySuyu.subtitle}</p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden border border-jade/10 bg-jade/10 sm:grid-cols-2 lg:grid-cols-4">
            {dict.whySuyu.items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 4) as 0 | 1 | 2 | 3} className="h-full">
                <article className="h-full bg-bone p-7 sm:p-8">
                  <p className="font-display text-4xl text-bronze-bright">0{index + 1}</p>
                  <h3 className="mt-7 font-display text-2xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-soft">{item.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experiences" className="bg-bone py-22 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <Eyebrow>{dict.experiences.eyebrow}</Eyebrow>
                <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{dict.experiences.title}</h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">{dict.experiences.subtitle}</p>
              </div>
              <Link href={`/${locale}/experiences`} className="inline-flex w-fit items-center border-b border-jade pb-1 text-sm font-semibold text-jade">{dict.common.viewAll}<span className="ml-2">→</span></Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {dict.experiences.items.map((experience, index) => (
              <Reveal key={experience.slug} delay={(index % 3) as 0 | 1 | 2 | 3}>
                <ExperienceCard experience={experience} locale={locale} dict={dict} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-jade-deep py-22 text-bone sm:py-28">
        <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border border-bone/10" aria-hidden />
        <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-bronze-bright/20" aria-hidden />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <Eyebrow light>{dict.partnerHome.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">{dict.partnerHome.title}</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-mist sm:text-lg">{dict.partnerHome.copy}</p>
            <Link href={`/${locale}/partners`} className="mt-9 inline-flex bg-bronze-bright px-7 py-4 text-sm font-semibold text-jade-deep transition-colors hover:bg-bone">{dict.partnerHome.cta}<span className="ml-3">↗</span></Link>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={1}>
            <div className="border border-bone/15 bg-bone/5 p-7 backdrop-blur-sm sm:p-9">
              <h3 className="font-display text-3xl">{dict.partnerHome.offerTitle}</h3>
              <ul className="mt-7 space-y-4">
                {dict.partnerHome.offers.map((offer) => (
                  <li key={offer} className="flex items-start gap-4 border-t border-bone/12 pt-4 text-sm text-mist sm:text-base"><span className="text-bronze-bright">✓</span>{offer}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden bg-fog py-22 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/panda.jpg" alt={dict.chengdu.items[0].title} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-jade-deep/55 to-transparent" />
              <p className="absolute bottom-6 left-6 font-display text-3xl text-bone">Chengdu · 成都</p>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>{dict.chengdu.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{dict.chengdu.title}</h2>
              <p className="mt-5 text-base leading-8 text-ink-soft sm:text-lg">{dict.chengdu.subtitle}</p>
            </Reveal>
            <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {dict.chengdu.items.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) as 0 | 1 | 2 | 3}>
                  <article className="border-t border-jade/18 py-6">
                    <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink-soft">{item.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bone py-22 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <Eyebrow>{dict.aboutHome.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">{dict.aboutHome.title}</h2>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={1}>
            <div className="space-y-5 text-base leading-8 text-ink-soft sm:text-lg">
              {dict.aboutHome.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <Link href={`/${locale}/about`} className="mt-7 inline-flex items-center text-sm font-semibold text-jade">{dict.aboutHome.cta}<span className="ml-2">→</span></Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-fog py-22 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Eyebrow>{dict.agencies.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ink sm:text-6xl">{dict.agencies.title}</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dict.agencies.items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) as 0 | 1 | 2 | 3} className="h-full">
                <article className="h-full border border-jade/10 bg-bone p-6">
                  <span className="text-xs font-semibold text-bronze">0{index + 1}</span>
                  <h3 className="mt-8 font-display text-2xl leading-tight text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-soft">{item.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-22 sm:py-28">
        <div className="mx-auto grid max-w-7xl overflow-hidden bg-jade-deep text-bone lg:grid-cols-2">
          <div className="relative min-h-80 lg:min-h-full">
            <Image src="/images/contact.jpg" alt={dict.contactHome.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-jade-deep/25" />
          </div>
          <Reveal className="p-8 sm:p-12 lg:p-16">
            <Eyebrow light>{dict.contactHome.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">{dict.contactHome.title}</h2>
            <p className="mt-5 text-base leading-8 text-mist">{dict.contactHome.subtitle}</p>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="flex flex-col gap-1 border-t border-bone/15 pt-4 sm:flex-row sm:justify-between"><dt className="text-mist/60">{contactLabels.website}</dt><dd>{dict.contactHome.website}</dd></div>
              <div className="flex flex-col gap-1 border-t border-bone/15 pt-4 sm:flex-row sm:justify-between"><dt className="text-mist/60">{contactLabels.general}</dt><dd><a href={`mailto:${dict.contactHome.general}`} className="hover:text-bronze-bright">{dict.contactHome.general}</a></dd></div>
              <div className="flex flex-col gap-1 border-t border-bone/15 pt-4 sm:flex-row sm:justify-between"><dt className="text-mist/60">{contactLabels.partnerships}</dt><dd><a href={`mailto:${dict.contactHome.partnerships}`} className="hover:text-bronze-bright">{dict.contactHome.partnerships}</a></dd></div>
              <div className="flex flex-col gap-1 border-t border-bone/15 pt-4 sm:flex-row sm:justify-between"><dt className="text-mist/60">{contactLabels.location}</dt><dd>{dict.contactHome.location}</dd></div>
            </dl>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/${locale}/contact`} className="inline-flex justify-center bg-bronze-bright px-6 py-3.5 text-sm font-semibold text-jade-deep hover:bg-bone">{dict.nav.contact}</Link>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex justify-center border border-bone/30 px-6 py-3.5 text-sm font-semibold text-bone hover:bg-bone/10">WhatsApp</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
