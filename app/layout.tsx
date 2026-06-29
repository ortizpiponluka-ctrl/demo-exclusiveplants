import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/site.config";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const accent = Space_Grotesk({ subsets: ["latin"], variable: "--font-accent", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://exclusiveplants.cl"),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  openGraph: { title: siteConfig.seo.title, description: siteConfig.seo.description, type: "website", locale: "es_CL", images: [{ url: "/images/hero.png", width: 1254, height: 1408 }] },
  twitter: { card: "summary_large_image", title: siteConfig.seo.title, description: siteConfig.seo.description, images: ["/images/hero.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#DDF75B", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const vars = { "--forest": siteConfig.colors.forest, "--mint": siteConfig.colors.mint, "--lime": siteConfig.colors.lime, "--lemon": siteConfig.colors.lemon, "--sky": siteConfig.colors.sky, "--paper": siteConfig.colors.paper } as CSSProperties;
  return <html lang="es"><body style={vars} className={`${sans.variable} ${accent.variable} font-sans antialiased`}>{children}</body></html>;
}
