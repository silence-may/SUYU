import { Reveal } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

export function Story({ dict }: { dict: Dictionary }) {
  return (
    <section id="story" className="relative overflow-hidden bg-jade-deep py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-bronze/10 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-bronze-bright">
            {dict.brand.slogan}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl text-bone sm:text-5xl md:text-6xl">
            {dict.story.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            {dict.story.lead}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t border-bone/15 pt-12 sm:mt-20 sm:pt-16 lg:grid-cols-2 lg:gap-20">
          <Reveal delay={1}>
            <p className="font-display text-5xl text-bronze-bright sm:text-6xl">
              {dict.story.xu.label}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-mist sm:text-lg">
              {dict.story.xu.copy}
            </p>
          </Reveal>
          <Reveal delay={2}>
            <p className="font-display text-5xl text-bronze-bright sm:text-6xl">
              {dict.story.you.label}
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-mist sm:text-lg">
              {dict.story.you.copy}
            </p>
          </Reveal>
        </div>

        <Reveal delay={3} className="mt-16 max-w-3xl space-y-6 sm:mt-20">
          <p className="text-lg leading-relaxed text-bone/90 sm:text-xl">
            {dict.story.belief}
          </p>
          <p className="text-base leading-relaxed text-mist sm:text-lg">
            {dict.story.promise}
          </p>
          <p className="font-display text-2xl italic leading-snug text-bone sm:text-3xl">
            {dict.story.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
