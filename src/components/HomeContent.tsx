import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getSiteContent } from "@/lib/site-content";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-xs font-semibold uppercase ${light ? "text-bronze-bright" : "text-bronze"}`}>{children}</p>;
}

export function HomeContent({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const content = getSiteContent(locale).home;
  const base = `/${locale}`;
  const whatsappHref = `https://wa.me/8615223091428?text=${encodeURIComponent(dict.contactHome.whatsappMessage)}`;

  return (
    <>
      <section id="beyond-tourism" className="bg-bone py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>{content.intro.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ink sm:text-6xl">{content.intro.title}</h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={1}>
            <p className="border-l-2 border-bronze-bright pl-6 text-base leading-8 text-ink-soft sm:text-lg">{content.intro.copy}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-fog py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>{content.services.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{content.services.title}</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {content.services.items.map((item, index) => (
              <Reveal key={item.title} delay={(index + 1) as 1 | 2 | 3} className="h-full">
                <Link href={`${base}${item.href}`} className="group block h-full overflow-hidden border border-jade/10 bg-bone">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={item.image!} alt={item.alt!} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                    <span className="absolute bottom-5 left-5 text-sm font-semibold text-bone">0{index + 1}</span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-ink-soft">{item.copy}</p>
                    <span className="mt-6 inline-flex text-sm font-semibold text-jade">{locale === "zh" ? "了解服务" : "Explore service"}<span className="ml-2 transition-transform group-hover:translate-x-1">→</span></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-jade-deep py-20 text-bone sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow light>{content.why.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">{content.why.title}</h2>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {content.why.items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 4) as 0 | 1 | 2 | 3}>
                <article className="border-t border-bone/25 pt-6">
                  <p className="text-sm font-semibold text-bronze-bright">0{index + 1}</p>
                  <h3 className="mt-5 font-display text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-mist">{item.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Eyebrow>{content.process.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{content.process.title}</h2>
            </div>
            <Link href={`${base}/how-it-works`} className="inline-flex w-fit items-center border-b border-jade pb-1 text-sm font-semibold text-jade">{content.process.cta}<span className="ml-2">→</span></Link>
          </Reveal>
          <div className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <div className="absolute left-[12.5%] right-[12.5%] top-4 hidden h-px bg-jade/20 md:block" aria-hidden />
            {content.process.items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 4) as 0 | 1 | 2 | 3} className="relative">
                <div className="flex h-8 w-8 items-center justify-center border border-bronze bg-bone text-xs font-semibold text-bronze">0{index + 1}</div>
                <h3 className="mt-6 font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-soft">{item.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fog py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Eyebrow>{content.experiences.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{content.experiences.title}</h2>
            </div>
            <Link href={`${base}/experiences`} className="inline-flex w-fit items-center border-b border-jade pb-1 text-sm font-semibold text-jade">{content.experiences.cta}<span className="ml-2">→</span></Link>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {content.experiences.items.map((item, index) => (
              <Reveal key={item.title} delay={(index + 1) as 1 | 2 | 3} className="h-full">
                <article className="h-full overflow-hidden bg-bone">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={item.image!} alt={item.alt!} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-bronze">0{index + 1}</p>
                    <h3 className="mt-4 font-display text-2xl leading-tight text-ink">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-ink-soft">{item.copy}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <Eyebrow>{content.trust.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-6xl">{content.trust.title}</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-ink-soft">{content.trust.copy}</p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={1}>
            <ul className="grid gap-px bg-jade/15 sm:grid-cols-2">
              {content.trust.items.map((item, index) => <li key={item} className="flex min-h-28 items-end bg-fog p-5 text-sm font-semibold text-ink"><span className="mr-3 text-bronze">0{index + 1}</span>{item}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-fog py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{content.faq.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl">{content.faq.title}</h2>
            <Link href={`${base}/faq`} className="mt-7 inline-flex items-center border-b border-jade pb-1 text-sm font-semibold text-jade">{content.faq.cta}<span className="ml-2">→</span></Link>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" delay={1}>
            <div className="border-t border-jade/20">
              {content.faq.items.map((item) => (
                <details key={item.title} className="group border-b border-jade/20 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl text-ink marker:content-none">
                    {item.title}<span className="text-bronze transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="max-w-2xl pt-4 text-sm leading-7 text-ink-soft">{item.copy}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate min-h-[28rem] overflow-hidden bg-jade-deep text-bone">
        <Image src="/images/chengdu-jinjiang-night.jpg" alt="" fill sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-jade-deep/82" />
        <Reveal className="relative mx-auto flex min-h-[28rem] max-w-4xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
          <Eyebrow light>{content.final.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">{content.final.title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-mist">{content.final.copy}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`${base}/contact`} className="inline-flex min-h-12 items-center justify-center bg-bronze-bright px-7 py-3.5 text-sm font-semibold text-jade-deep hover:bg-bone">{content.final.cta}<span className="ml-3">→</span></Link>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center border border-bone/40 px-7 py-3.5 text-sm font-semibold text-bone hover:bg-bone/10">WhatsApp</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
