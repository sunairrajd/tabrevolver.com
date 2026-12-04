import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://tabrevolver.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tab Revolver – Auto Rotate & Revolve Tabs in Chrome & Edge",
  description:
    "Tab Revolver makes it easy to auto-rotate and revolve tabs in Google Chrome, Microsoft Edge, and Brave. Set custom per-tab intervals, auto-reload dashboards, and power office TVs hands-free.",
  keywords: [
    "tab revolver",
    "revolver tabs",
    "auto rotate tabs",
    "chrome tab rotator",
    "edge tab revolver",
    "tab slideshow extension",
    "auto switch tabs chrome",
    "dashboard rotation extension",
    "kiosk tab rotator",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Tab Revolver – Auto Rotate & Revolve Tabs in Chrome & Edge",
    description:
      "Automatically cycle through open tabs at custom speeds. Turn Chrome or Edge into a hands-free dashboard slideshow for monitoring, KPIs, and office TVs.",
    url: SITE_URL,
    siteName: "Tab Revolver",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tab Revolver – Auto Rotate & Revolve Tabs in Chrome & Edge",
    description:
      "The fast Manifest V3 extension to auto-rotate tabs in Chrome & Edge with custom per-tab intervals, auto-reload, and auto-scroll.",
  },
  category: "technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1A1A1A] selection:bg-[#C3E046] selection:text-black">
        {children}
      </body>
    </html>
  );
}
