import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/ServicePage";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteContent } from "@/lib/site-content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const content = getSiteContent(locale).healthPage;
  return { title: content.metaTitle, description: content.metaDescription, keywords: ["China health concierge", "China medical tourism support", "China wellness travel"] };
}

export default async function HealthConciergeRoute({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  return <ServicePage locale={raw} dict={getDictionary(raw)} content={getSiteContent(raw).healthPage} />;
}
