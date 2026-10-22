import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { JsonLd } from "@/components/JsonLd";
import { getSiteUrl, localBusinessJsonLd } from "@/lib/site";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Smart Scanning Canada | Authorized Proceq NDT Rentals",
    template: "%s | Smart Scanning Canada",
  },
  description:
    "Canada's exclusive source for authorized Proceq NDT rentals and sales. GPR, ultrasonic, impact-echo, and cover-meter equipment from Winnipeg, shipped where the job is.",
  applicationName: "Smart Scanning Canada",
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Smart Scanning Canada",
    title: "Smart Scanning Canada | Authorized Proceq NDT Rentals",
    description:
      "Rent or buy authorized Proceq GPR and NDT equipment anywhere in Canada. Where you need it. When you need it.",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1800,
        height: 1026,
        alt: "Proceq concrete GPR on a slab with the iPad app showing a live radargram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Scanning Canada",
    description:
      "Authorized Proceq NDT rentals and sales across Canada. Built for Professionals.",
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#16181b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-CA"
      className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={localBusinessJsonLd(siteUrl)} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-lime focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
