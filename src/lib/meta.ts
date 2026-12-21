import type { Metadata } from "next";
import { site } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";

const SUFFIX = " — Benito Estudio";

/**
 * Metadatos de una página: título (la plantilla del layout le suma
 * " — Benito Estudio"), descripción, canonical absoluta, idiomas (hreflang),
 * Open Graph y Twitter completos.
 *
 * Importante: en Next, `openGraph` y `twitter` de una página REEMPLAZAN a los del
 * layout (no se combinan), por eso acá se arman completos.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  meta: { title: string; description: string },
  opts: {
    image?: { url: string; alt: string; width?: number; height?: number };
    type?: "website" | "article";
    /** true = el título se usa tal cual, sin " — Benito Estudio" */
    absolute?: boolean;
  } = {},
): Metadata {
  const url = localePath(locale, path);
  const image = opts.image ?? { url: site.ogImage, alt: site.name, width: 1200, height: 630 };
  if (opts.image && opts.image.url.startsWith("/og/")) Object.assign(image, { width: 1200, height: 630 });
  const fullTitle = opts.absolute ? meta.title : `${meta.title}${SUFFIX}`;
  return {
    title: opts.absolute ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: { es: localePath("es", path), en: localePath("en", path), "x-default": localePath("es", path) },
    },
    openGraph: {
      type: opts.type ?? "website",
      siteName: site.name,
      locale: locale === "es" ? "es_AR" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_AR"],
      title: fullTitle,
      description: meta.description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: meta.description,
      images: [image.url],
    },
  };
}
