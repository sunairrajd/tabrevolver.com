import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BASE_METADATA, HtmlShell } from "@/components/HtmlShell";

export const metadata: Metadata = BASE_METADATA;

export default function EnglishRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}
