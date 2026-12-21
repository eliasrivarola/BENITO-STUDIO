import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import MetaPixel from "@/components/MetaPixel";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { isLocale, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { introScript } from "@/lib/intro";
import { siteGraph } from "@/lib/schema";
import "../globals.css";

/* Sans espaciada (línea del logo) + serif elegante para títulos */
const sans = Jost({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#f4efe7",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    authors: [{ name: site.artist, url: site.url }],
    creator: site.artist,
    publisher: site.name,
    category: locale === "es" ? "Arte e interiorismo" : "Art and interior design",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    // Códigos de verificación de Search Console / Bing (se completan en src/data/seo.ts)
    verification: {
      google: seo.verification.google || undefined,
      other: seo.verification.bing ? { "msvalidate.01": seo.verification.bing } : undefined,
    },
    title: { default: t.meta.title, template: "%s — Benito Estudio" },
    description: t.meta.description,
    alternates: {
      canonical: localePath(locale, "/"),
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === "es" ? "es_AR" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_AR"],
      url: localePath(locale, "/"),
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [site.ogImage] },
    icons: {
      icon: [
        { url: "/logo/favicon-16.png", sizes: "16x16", type: "image/png" },
        { url: "/logo/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/logo/favicon-48.png", sizes: "48x48", type: "image/png" },
      ],
      apple: { url: "/logo/favicon-180.png", sizes: "180x180" },
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <html lang={locale} className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide antes de pintar si se muestra la intro (una vez por sesión) */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body id="top">
        <SmoothScroll />
        <Header locale={locale} nav={t.nav} a11y={t.a11y} whatsapp={t.whatsapp} ctas={{ arte: t.contacto.arte, interiorismo: t.contacto.interiorismo }} />
        {children}
        <Footer locale={locale} t={t.footer} nav={t.nav} a11y={t.a11y} />
        <WhatsAppFloat whatsapp={t.whatsapp} t={t.float} />
        <MetaPixel />
        <JsonLd data={siteGraph(locale, t)} />
      </body>
    </html>
  );
}
