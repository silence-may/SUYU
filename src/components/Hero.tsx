import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt={dict.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center animate-hero-drift"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jade-deep via-jade-deep/45 to-jade-deep/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,transparent_0%,rgba(10,20,16,0.35)_70%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-40">
        <p
          className="animate-fade-up font-display text-5xl leading-none tracking-tight text-bone sm:text-7xl md:text-8xl lg:text-9xl"
          style={{ animationDelay: "0.05s" }}
        >
          {dict.brand.name}
        </p>

        <h1
          className="animate-fade-up mt-6 max-w-2xl font-display text-2xl italic leading-snug text-bone/95 sm:mt-8 sm:text-4xl md:text-5xl"
          style={{ animationDelay: "0.22s" }}
        >
          {dict.hero.headline}
        </h1>

        <p
          className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-mist sm:mt-6 sm:text-lg"
          style={{ animationDelay: "0.38s" }}
        >
          {dict.hero.subtitle}
        </p>

        <div
          className="animate-fade-up mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
          style={{ animationDelay: "0.52s" }}
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-bronze-bright px-7 py-3.5 text-sm font-medium tracking-wide text-jade-deep transition-colors hover:bg-bone"
          >
            {dict.hero.ctaPrimary}
          </a>
          <a
            href="#experiences"
            className="inline-flex items-center justify-center border border-bone/40 px-7 py-3.5 text-sm font-medium tracking-wide text-bone transition-colors hover:border-bone hover:bg-bone/10"
          >
            {dict.hero.ctaSecondary}
          </a>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-6 right-5 hidden items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-bone/50 sm:flex sm:right-8"
        aria-hidden
      >
        <span className="animate-soft-pulse h-px w-8 bg-bone/50" />
        {dict.brand.location}
      </div>
    </section>
  );
}
