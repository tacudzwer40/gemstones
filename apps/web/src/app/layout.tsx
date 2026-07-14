import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { OrganizationJsonLd } from "@/components/seo/structured-data";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} — ${site.tagline}`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    "gold investment",
    "gemstone investment",
    "buy gold bars",
    "diamonds",
    "emerald",
    "precious metals",
    "international investors",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: `${site.fullName} — ${site.tagline}`,
    description: site.description,
    siteName: site.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-dvh bg-obsidian text-ivory antialiased"
        suppressHydrationWarning
      >
        <OrganizationJsonLd />
        <Providers>
          <SiteHeader />
          <main className="relative">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
