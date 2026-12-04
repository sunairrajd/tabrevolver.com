import type { Metadata } from "next";
import { HomePageView } from "@/components/HomePageView";
import { getLocaleMetadata } from "@/lib/i18n";

export const metadata: Metadata = getLocaleMetadata("en");

export default function HomePage() {
  return <HomePageView locale="en" />;
}
