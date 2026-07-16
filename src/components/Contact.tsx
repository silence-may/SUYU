import Image from "next/image";
import { Reveal } from "./Reveal";
import type { Dictionary } from "@/i18n/dictionaries";

export function Contact({ dict }: { dict: Dictionary }) {
  const whatsappHref = `https://wa.me/6281234567890?text=${encodeURIComponent(
    dict.contact.whatsappMessage,
  )}`;

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/contact.jpg"
          alt={dict.contact.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-jade-deep/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-jade-deep via-jade-deep/75 to-jade-deep/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl text-bone sm:text-5xl md:text-6xl">
            {dict.contact.title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
            {dict.contact.subtitle}
          </p>
        </Reveal>

        <Reveal
          delay={1}
          className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-bronze-bright px-8 py-4 text-sm font-medium tracking-wide text-jade-deep transition-colors hover:bg-bone"
          >
            {dict.contact.whatsapp}
          </a>
          <a
            href={`mailto:${dict.contact.email}`}
            className="inline-flex items-center justify-center border border-bone/35 px-8 py-4 text-sm font-medium tracking-wide text-bone transition-colors hover:border-bone hover:bg-bone/10"
          >
            {dict.contact.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
