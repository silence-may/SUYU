import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HomeContent } from "@/components/HomeContent";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <Header locale={raw} dict={dict} />
      <main>
        <Hero locale={raw} dict={dict} />
        <HomeContent locale={raw} dict={dict} />
      </main>
      <Footer locale={raw} dict={dict} />
    </>
  );
}
