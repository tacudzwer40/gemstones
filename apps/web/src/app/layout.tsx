import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { MaintenanceGate } from "@/components/layout/maintenance-gate";
import { InteractionTracker } from "@/components/analytics/interaction-tracker";
import { OrganizationJsonLd } from "@/components/seo/structured-data";
import { site } from "@/lib/site";
import { readDb } from "@/lib/server/store";
import { getAuthResolution } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

// Show the full desktop layout on all devices (no mobile layout switch).
export const viewport: Viewport = {
  width: 1280,
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} — ${site.tagline}`,
    template: `%s | ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    "gemstone investment",
    "emerald investment",
    "ruby investment",
    "sapphire",
    "diamonds",
    "gold investment",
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

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const db = readDb();
  const auth = await getAuthResolution();
  const isAdmin = auth.user?.role === "admin";

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="min-h-dvh bg-obsidian text-ivory antialiased"
        suppressHydrationWarning
      >
        <OrganizationJsonLd />
        <Providers>
          <InteractionTracker />
          <AnnouncementBar
            enabled={db.settings.announcementEnabled}
            text={db.settings.announcementText}
          />
          <SiteHeader />
          <main className="relative">
            <MaintenanceGate
              enabled={db.settings.maintenanceMode}
              movedToUrl={db.settings.movedToUrl}
              isAdmin={isAdmin}
            >
              {children}
            </MaintenanceGate>
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
