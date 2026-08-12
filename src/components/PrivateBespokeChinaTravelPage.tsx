import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type PrivateTravelContent = Dictionary["privateTravelPage"];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-[10px] font-semibold tracking-[0.24em] uppercase sm:text-xs ${
        light ? "text-bronze-bright" : "text-bronze"
      }`}
    >
      {children}
    </p>
  );
}

function Arrow() {
  return <span className="ml-3 text-base transition-transform group-hover:translate-x-1">↗</span>;
}

export function PrivateBespokeChinaTravelPage({
  locale,
  content,
}: {
  locale: Locale;
  content: PrivateTravelContent;
}) {
  const base = `/${locale}`;

  return (
    <>
      <main className="overflow-hidden">
        <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-jade-deep text-bone">
          <Image
            src={content.heroImage}
            alt={content.heroAlt}
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="animate-hero-drift object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,20,0.92)_0%,rgba(20,53,43,0.7)_43%,rgba(20,53,43,0.12)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,25,20,0.92)_0%,rgba(20,53,43,0.05)_62%,rgba(10,25,20,0.32)_100%)]" />

          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-24 lg:pb-28">
            <Reveal className="max-w-3xl">
              <Eyebrow light>{content.eyebrow}</Eyebrow>
              <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.96] tracking-[-0.03em] sm:text-7xl lg:text-[6.7rem]">
                {content.title}
              </h1>
              <p className="mt-7 max-w-xl font-display text-2xl leading-tight text-bone/90 sm:text-3xl">
                {content.heroSubtitle}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-mist sm:text-base sm:leading-8">
                {content.heroDescription}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={`${base}/contact`}
                  className="group inline-flex items-center bg-bronze-bright px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-jade-deep transition-colors hover:bg-bone sm:px-7"
                >
                  {content.primaryCta}
                  <Arrow />
                </Link>
                <a
                  href="#signature-journeys"
                  className="group inline-flex items-center border border-bone/35 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-bone transition-colors hover:border-bone hover:bg-bone/10 sm:px-7"
                >
                  {content.secondaryCta}
                  <span className="ml-3 text-base transition-transform group-hover:translate-y-1">↓</span>
                </a>
              </div>
            </Reveal>

            <div className="mt-16 flex items-end justify-between gap-8 border-t border-bone/20 pt-5 text-[10px] font-medium tracking-[0.2em] text-bone/65 uppercase sm:mt-24">
              <span>{content.locationLabel}</span>
              <span className="hidden items-center gap-3 sm:flex">
                <span className="h-px w-12 bg-bronze-bright/70" aria-hidden />
                {content.heroSignature}
              </span>
              <a href="#crafted-around-you" className="group inline-flex items-center gap-2 hover:text-bone">
                {content.scrollLabel}
                <span className="text-bronze-bright transition-transform group-hover:translate-y-1">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section id="crafted-around-you" className="bg-bone py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
              <Reveal className="lg:col-span-7">
                <Eyebrow>{content.introEyebrow}</Eyebrow>
                <h2 className="mt-5 max-w-4xl font-display text-4xl leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl lg:text-7xl">
                  {content.introTitle}
                </h2>
              </Reveal>
              <Reveal className="lg:col-span-4 lg:col-start-9" delay={1}>
                <div className="border-l border-bronze/45 pl-6 sm:pl-8">
                  <p className="font-display text-2xl leading-tight text-jade sm:text-3xl">{content.introCopy[0]}</p>
                  <p className="mt-5 text-sm leading-7 text-ink-soft">{content.introCopy[1]}</p>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-10 max-w-3xl" delay={1}>
              <p className="text-base leading-8 text-ink-soft sm:text-lg">{content.introCopy[2]}</p>
            </Reveal>

            <div className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-18 lg:gap-7">
              {content.features.map((feature, index) => (
                <Reveal key={feature.title} delay={(index + 1) as 1 | 2 | 3} className="h-full">
                  <article className="group h-full border border-jade/10 bg-fog">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={feature.image}
                        alt={feature.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-5 font-display text-4xl text-bone/90">0{index + 1}</span>
                    </div>
                    <div className="p-6 sm:p-7">
                      <h3 className="font-display text-3xl leading-tight text-ink">{feature.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-ink-soft">{feature.copy}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-jade-deep py-20 text-bone sm:py-28 lg:py-32">
          <div className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full border border-bone/10" aria-hidden />
          <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full border border-bronze-bright/20" aria-hidden />
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <Eyebrow light>{content.conciergeEyebrow}</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.03] tracking-[-0.02em] sm:text-6xl">
                  {content.conciergeTitle}
                </h2>
              </Reveal>
              <Reveal className="lg:col-span-6 lg:col-start-7" delay={1}>
                <div className="space-y-5 text-base leading-8 text-mist sm:text-lg">
                  {content.conciergeCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <div className="mt-8 flex items-center gap-4 text-xs font-semibold tracking-[0.16em] text-bronze-bright uppercase">
                  <span className="h-px w-12 bg-bronze-bright" aria-hidden />
                  {content.conciergeNote}
                </div>
              </Reveal>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-18 lg:gap-7">
              {content.services.map((service, index) => (
                <Reveal key={service.title} delay={(index % 3) as 0 | 1 | 2 | 3} className="h-full">
                  <article className="group grid h-full overflow-hidden border border-bone/15 bg-bone/5 sm:grid-cols-[0.78fr_1.22fr]">
                    <div className="relative min-h-64 overflow-hidden sm:min-h-full">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 31vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-5 font-display text-4xl text-bone/90">0{index + 1}</span>
                    </div>
                    <div className="p-6 sm:p-8">
                      <h3 className="font-display text-3xl leading-tight text-bone sm:text-4xl">{service.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-mist">{service.copy}</p>
                      <ul className="mt-6 space-y-2.5 border-t border-bone/15 pt-5 text-sm leading-6 text-mist/90">
                        {service.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze-bright" aria-hidden />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="signature-journeys" className="bg-fog py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <Eyebrow>{content.journeysEyebrow}</Eyebrow>
                  <h2 className="mt-5 font-display text-4xl leading-[1.03] tracking-[-0.02em] text-ink sm:text-6xl">
                    {content.journeysTitle}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">{content.journeysSubtitle}</p>
                </div>
                <Link
                  href={`${base}/contact`}
                  className="group inline-flex w-fit items-center border-b border-jade pb-1 text-sm font-semibold text-jade"
                >
                  {content.primaryCta}
                  <Arrow />
                </Link>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-18 lg:gap-8">
              {content.journeys.map((journey, index) => (
                <Reveal key={journey.title} delay={(index % 3) as 0 | 1 | 2 | 3}>
                  <article className="group h-full overflow-hidden bg-bone shadow-[0_18px_60px_rgba(16,25,22,0.08)]">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={journey.image}
                        alt={journey.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-bone sm:inset-x-7 sm:bottom-7">
                        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase">0{index + 1} / {content.journeyCardLabel}</span>
                        <span className="border border-bone/45 bg-ink/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase backdrop-blur-sm">{journey.duration}</span>
                      </div>
                    </div>
                    <div className="p-6 sm:p-8">
                      <h3 className="font-display text-3xl leading-tight text-ink sm:text-4xl">{journey.title}</h3>
                      <p className="mt-2 font-display text-xl leading-snug text-jade/80">{journey.subtitle}</p>
                      <p className="mt-4 text-sm leading-7 text-ink-soft sm:text-base">{journey.copy}</p>
                      <Link href={`${base}/contact`} className="group/link mt-6 inline-flex items-center text-sm font-semibold text-jade">
                        {content.primaryCta}
                        <span className="ml-2 transition-transform group-hover/link:translate-x-1">→</span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bone py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-3xl">
              <Eyebrow>{content.processEyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.03] tracking-[-0.02em] text-ink sm:text-6xl">{content.processTitle}</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-ink-soft sm:text-lg">{content.processSubtitle}</p>
            </Reveal>

            <div className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6 lg:mt-20">
              <div className="absolute left-[12.5%] right-[12.5%] top-3 hidden h-px bg-jade/15 md:block" aria-hidden />
              {content.processSteps.map((step, index) => (
                <Reveal key={step.title} delay={(index % 4) as 0 | 1 | 2 | 3} className="relative">
                  <div className="flex items-center gap-4 md:block">
                    <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-bronze bg-bone text-[10px] font-semibold tracking-[0.1em] text-bronze">
                      0{index + 1}
                    </div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-bronze uppercase md:mt-5">{content.stepLabel} 0{index + 1}</p>
                  </div>
                  <h3 className="mt-4 pl-11 font-display text-3xl leading-tight text-ink md:pl-0">{step.title}</h3>
                  <p className="mt-3 pl-11 text-sm leading-7 text-ink-soft md:pl-0">{step.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-jade-deep py-20 text-bone sm:py-28 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-4xl">
                <Eyebrow light>{content.whyEyebrow}</Eyebrow>
                <h2 className="mt-5 font-display text-4xl leading-[1.03] tracking-[-0.02em] sm:text-6xl">{content.whyTitle}</h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-mist sm:text-lg">{content.whySubtitle}</p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-18 lg:grid-cols-4 lg:gap-6">
              {content.whyItems.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) as 0 | 1 | 2 | 3} className="h-full">
                  <article className="group relative flex min-h-[24rem] h-full overflow-hidden border border-bone/15 bg-bone/10">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,25,20,0.95)_0%,rgba(20,53,43,0.26)_55%,rgba(20,53,43,0.08)_100%)]" />
                    <div className="relative mt-auto p-6 sm:p-7">
                      <p className="font-display text-4xl text-bronze-bright">0{index + 1}</p>
                      <h3 className="mt-5 font-display text-3xl leading-tight text-bone">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-mist">{item.copy}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate flex min-h-[58svh] items-center overflow-hidden bg-jade-deep text-center text-bone">
          <Image src={content.finalImage} alt={content.finalAlt} fill sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,20,0.78),rgba(20,53,43,0.38),rgba(10,25,20,0.72))]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,25,20,0.72),transparent_55%,rgba(10,25,20,0.25))]" />
          <Reveal className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8">
            <Eyebrow light>{content.finalEyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.03em] sm:text-7xl">{content.finalTitle}</h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-mist sm:text-lg">{content.finalCopy}</p>
            <Link href={`${base}/contact`} className="group mt-9 inline-flex items-center bg-bronze-bright px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-jade-deep transition-colors hover:bg-bone">
              {content.finalCta}
              <Arrow />
            </Link>
          </Reveal>
        </section>
      </main>
    </>
  );
}
