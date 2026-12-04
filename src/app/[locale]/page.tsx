import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePageView } from "@/components/HomePageView";
import { getLocaleMetadata, type Locale } from "@/lib/i18n";

const SUPPORTED_LOCALES: Exclude<Locale, "en">[] = ["ja", "es", "pt"];

function isSupportedLocale(value: string): value is Exclude<Locale, "en"> {
  return SUPPORTED_LOCALES.includes(value as Exclude<Locale, "en">);
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    return {};
  }
  return getLocaleMetadata(locale);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }
  return <HomePageView locale={locale} />;
}
