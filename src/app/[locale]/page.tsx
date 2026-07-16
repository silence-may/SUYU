import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Experiences } from "@/components/Experiences";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journeys } from "@/components/Journeys";
import { Story } from "@/components/Story";
import { WhyUs } from "@/components/WhyUs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const dict = getDictionary(raw);

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main className="flex-1">
        <Hero dict={dict} />
        <Story dict={dict} />
        <Experiences dict={dict} />
        <Journeys key={raw} dict={dict} />
        <WhyUs dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
