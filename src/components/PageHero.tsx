import Image from "next/image";

export function PageHero({ eyebrow, title, subtitle, image = "/images/chengdu-skyline-mountains.jpg", imageAlt = "Chengdu skyline beneath the mountains", children }: { eyebrow: string; title: string; subtitle: string; image?: string; imageAlt?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-jade-deep pt-32 text-bone sm:pt-40">
      <Image src={image} alt={imageAlt} fill priority loading="eager" sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,25,20,0.94)_0%,rgba(10,25,20,0.78)_46%,rgba(10,25,20,0.28)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,25,20,0.72)_0%,transparent_58%,rgba(10,25,20,0.22)_100%)]" />
      <div className="relative mx-auto max-w-7xl px-5 pb-18 sm:px-8 sm:pb-24">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-bronze-bright">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] tracking-[-0.02em] sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-mist sm:text-lg">{subtitle}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
