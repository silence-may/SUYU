import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PrivateBespokeChinaTravelPage } from "@/components/PrivateBespokeChinaTravelPage";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const content = getDictionary(locale).privateTravelPage;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
  };
}

export default async function PrivateBespokeChinaTravelRoute({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <Header locale={raw} dict={dict} />
      <PrivateBespokeChinaTravelPage locale={raw} content={dict.privateTravelPage} />
      <Footer locale={raw} dict={dict} />
    </>
  );
}
