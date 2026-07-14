import Image from "next/image";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

const images = [
  "/images/panda.jpg",
  "/images/food.jpg",
  "/images/mountain.jpg",
];

export function Experiences({ dict }: { dict: Dictionary }) {
  const experiences = dict.experiences.items.map((item, index) => ({
    ...item,
    image: images[index],
  }));

  return (
    <section
      id="experiences"
      className="relative overflow-hidden bg-fog py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-jade/10 blur-3xl"
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl text-ink sm:text-5xl md:text-6xl">
            {dict.experiences.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {dict.experiences.subtitle}
          </p>
        </Reveal>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {experiences.map((item, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal key={item.title} delay={(index % 3) as 0 | 1 | 2 | 3}>
                <article
                  className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden lg:col-span-7">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-xs font-medium tracking-[0.22em] uppercase text-bronze">
                      0{index + 1}
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
                      {item.copy}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
