import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/site-shell";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Savari | AI automation consulting for South African SMEs",
    template: "%s | Savari",
  },
  description: siteConfig.description,
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Savari",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Savari",
    images: [
      {
        url: "/savari-logo.svg",
        width: 1200,
        height: 630,
        alt: "Savari logo",
      },
    ],
    locale: "en_ZA",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-ZA">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
