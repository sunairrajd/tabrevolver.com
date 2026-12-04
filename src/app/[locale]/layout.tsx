import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BASE_METADATA, HtmlShell } from "@/components/HtmlShell";

export const metadata: Metadata = BASE_METADATA;

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <HtmlShell lang={locale}>{children}</HtmlShell>;
}
