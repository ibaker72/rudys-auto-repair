import type { Metadata } from "next";
import "./globals.css";
import { RUDYS } from "@/lib/business/rudys";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: RUDYS.seo.defaultTitle,
    template: RUDYS.seo.titleTemplate,
  },
  description: RUDYS.seo.defaultDescription,
  keywords: RUDYS.seo.keywords,
  applicationName: RUDYS.name,
  authors: [{ name: RUDYS.legalName }],
  openGraph: {
    type: "website",
    siteName: RUDYS.name,
    title: RUDYS.seo.defaultTitle,
    description: RUDYS.seo.defaultDescription,
    locale: "en_US",
    url: env.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: RUDYS.seo.defaultTitle,
    description: RUDYS.seo.defaultDescription,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
