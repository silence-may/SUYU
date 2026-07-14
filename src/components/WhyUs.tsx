import { Reveal } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

export function WhyUs({ dict }: { dict: Dictionary }) {
  return (
    <section id="why" className="bg-fog py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-4xl text-ink sm:text-5xl md:text-6xl">
              {dict.why.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              {dict.why.subtitle}
            </p>
          </Reveal>

          <div className="space-y-10 lg:col-span-7 lg:space-y-12">
            {dict.why.items.map((reason, index) => (
              <Reveal
                key={reason.title}
                delay={Math.min(index + 1, 3) as 1 | 2 | 3}
              >
                <div className="border-t border-jade/15 pt-8">
                  <h3 className="font-display text-2xl text-ink sm:text-3xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft">
                    {reason.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
