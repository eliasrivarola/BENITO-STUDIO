import type { MetadataRoute } from "next";
import { obras } from "@/data/obras";
import { proceso } from "@/data/proceso";
import { site } from "@/data/site";
import { localePath, locales } from "@/i18n/config";

/**
 * sitemap.xml: cada página en español y en inglés, con su versión alternativa
 * (hreflang), fecha de actualización, prioridad e imágenes principales.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;
  const lastModified = new Date();

  const video = site.hero.video
    ? [{ title: "Benito Estudio", thumbnail_loc: `${site.url}${site.hero.videoPoster}`, description: "Proceso de una obra: agua en aerosol sobre tinta negra en un lienzo blanco.", content_loc: `${site.url}${site.hero.video}` }]
    : [];

  const entries = (path: string, priority: number, images: readonly string[] = [], videos: typeof video = []): MetadataRoute.Sitemap =>
    locales.map((locale) => ({
      url: abs(localePath(locale, path)),
      lastModified,
      changeFrequency: "monthly",
      priority: locale === "es" ? priority : Math.round(priority * 0.8 * 10) / 10,
      alternates: { languages: { es: abs(localePath("es", path)), en: abs(localePath("en", path)), "x-default": abs(localePath("es", path)) } },
      images: images.map((src) => `${site.url}${src}`),
      ...(videos.length > 0 && { videos }),
    }));

  return [
    ...entries("/", 1, [site.hero.videoPoster, site.hero.image, site.ogImage, ...site.caminos.arte, ...site.caminos.interiorismo], video),
    ...entries("/obras", 0.9, [...obras.map((o) => o.fotos[0].src), ...site.pasos, ...proceso.map((p) => p.src)]),
    ...entries("/interiorismo", 0.9, [site.interiorismo.hero, site.interiorismo.paraQuien, ...site.interiorismo.pasos, ...site.interiorismo.proyectos.map((p) => p.src)]),
    ...entries("/estudio", 0.6, [site.sobreImage]),
    ...entries("/profesionales", 0.5, [site.og.profesionales]),
    ...obras.flatMap((o) => entries(`/obras/${o.slug}`, 0.7, o.fotos.map((f) => f.src))),
  ];
}
