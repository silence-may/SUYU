import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary, Experience } from "@/i18n/dictionaries";
import { experienceImages } from "@/lib/experiences";

export function ExperienceCard({ experience, locale, dict, index }: { experience: Experience; locale: Locale; dict: Dictionary; index: number }) {
  return (
    <Link href={`/${locale}/experiences/${experience.slug}`} className="group block overflow-hidden bg-bone shadow-[0_16px_50px_rgba(16,25,22,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={experienceImages[experience.slug]} alt={experience.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-5 top-5 bg-jade-deep/88 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-bone uppercase backdrop-blur">0{index + 1}</span>
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-bronze">{experience.duration} <span className="mx-2 text-jade/25">|</span> {experience.category}</p>
        <h3 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">{experience.title}</h3>
        <p className="mt-2 font-display text-xl leading-snug text-jade/75">{experience.subtitle}</p>
        <p className="mt-4 text-sm leading-7 text-ink-soft sm:text-base">{experience.summary}</p>
        <span className="mt-6 inline-flex items-center text-sm font-semibold text-jade transition-colors group-hover:text-bronze">{dict.common.learnMore}<span className="ml-2 transition-transform group-hover:translate-x-1">→</span></span>
      </div>
    </Link>
  );
}
