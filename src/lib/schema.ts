/**
 * Datos estructurados (schema.org, JSON-LD) conectados por @id.
 *
 *   Organización (ArtGallery) ──founder──▶ Persona (Josefina Benito)
 *        ▲  publisher                         ▲ creator
 *   WebSite                              VisualArtwork (cada obra)
 *   Service "Arte a medida" / "Interiorismo virtual" ──provider──▶ Organización
 *
 * Solo datos confirmados: lo que falta se completa en src/data/seo.ts.
 */
import { formatMedidas, type Obra } from "@/data/obras";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;
const img = (src: string) => `${site.url}${src}`;

export const ids = {
  organizacion: `${site.url}/#organizacion`,
  sitio: `${site.url}/#sitio`,
  persona: `${site.url}/#josefina-benito`,
  servicioArte: `${site.url}/obras#servicio`,
  servicioInteriorismo: `${site.url}/interiorismo#servicio`,
};

const sameAs = [site.instagram.url, ...Object.values(seo.sameAs)].filter(Boolean);
const lang = (locale: Locale) => (locale === "es" ? "es-AR" : "en");

/** Entidades del sitio entero: estudio, sitio web, artista y servicios. Van en todas las páginas. */
export function siteGraph(locale: Locale, t: Dictionary) {
  return [
    {
      "@type": "ArtGallery",
      "@id": ids.organizacion,
      name: site.name,
      url: site.url,
      description: t.meta.description,
      logo: { "@type": "ImageObject", url: img("/logo/favicon-512.png"), width: 512, height: 512 },
      image: img(site.ogImage),
      email: site.email,
      telephone: `+${site.whatsapp}`,
      address: { "@type": "PostalAddress", ...seo.address },
      areaServed: seo.areaServed,
      founder: { "@id": ids.persona },
      makesOffer: [{ "@id": ids.servicioArte }, { "@id": ids.servicioInteriorismo }],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: `+${site.whatsapp}`,
        email: site.email,
        availableLanguage: ["Spanish", "English"],
      },
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": ids.sitio,
      url: site.url,
      name: site.name,
      inLanguage: ["es-AR", "en"],
      publisher: { "@id": ids.organizacion },
    },
    {
      "@type": "Person",
      "@id": ids.persona,
      name: site.artist,
      jobTitle: t.estudio.role,
      description: t.estudio.paragraphs[0],
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Católica de Córdoba" },
      worksFor: { "@id": ids.organizacion },
      knowsAbout: ["Arquitectura", "Arte abstracto", "Interiorismo"],
      address: { "@type": "PostalAddress", ...seo.address },
      url: abs(localePath(locale, "/estudio")),
      sameAs: [site.instagram.url],
    },
    // los dos servicios van en todas las páginas: la organización los referencia
    servicioArte(locale, t),
    servicioInteriorismo(locale, t),
  ];
}

/** Servicio "Arte a medida" (con precio de referencia confirmado) */
export function servicioArte(locale: Locale, t: Dictionary) {
  return {
    "@type": "Service",
    "@id": ids.servicioArte,
    name: t.obrasPage.label,
    serviceType: locale === "es" ? "Obras de arte a medida" : "Bespoke artworks",
    description: t.obrasPage.meta.description,
    url: abs(localePath(locale, "/obras")),
    provider: { "@id": ids.organizacion },
    areaServed: seo.areaServed,
    inLanguage: lang(locale),
    offers: {
      "@type": "Offer",
      priceCurrency: "ARS",
      priceSpecification: { "@type": "PriceSpecification", minPrice: seo.precioDesdeARS, priceCurrency: "ARS" },
      availability: "https://schema.org/InStock",
    },
  };
}

/** Servicio "Interiorismo virtual" (sin precio: se define según el proyecto) */
export function servicioInteriorismo(locale: Locale, t: Dictionary) {
  return {
    "@type": "Service",
    "@id": ids.servicioInteriorismo,
    name: t.interiorismoPage.label,
    serviceType: locale === "es" ? "Interiorismo virtual" : "Virtual interior design",
    description: t.interiorismoPage.meta.description,
    url: abs(localePath(locale, "/interiorismo")),
    provider: { "@id": ids.organizacion },
    areaServed: seo.areaServed,
    inLanguage: lang(locale),
    image: site.interiorismo.proyectos.map((p) => img(p.src)),
  };
}

/**
 * La página en sí (WebPage / CollectionPage / AboutPage): qué es, de qué trata,
 * su imagen principal y a qué sitio pertenece. Ayuda a buscadores y a IA a
 * entender cada página como una unidad.
 */
export function webPage(
  locale: Locale,
  path: string,
  meta: { title: string; description: string },
  opts: { type?: "WebPage" | "CollectionPage" | "AboutPage"; image?: string; about?: string; extra?: Record<string, unknown> } = {},
) {
  const url = abs(localePath(locale, path));
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#pagina`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: lang(locale),
    isPartOf: { "@id": ids.sitio },
    about: { "@id": opts.about ?? ids.organizacion },
    ...(opts.image && { primaryImageOfPage: { "@type": "ImageObject", url: img(opts.image) } }),
    ...opts.extra,
  };
}

/** Video de la portada (VideoObject): Google lo puede mostrar en resultados de video. */
export function heroVideo(locale: Locale, t: Dictionary) {
  if (!site.hero.video) return null;
  return {
    "@type": "VideoObject",
    "@id": `${abs(localePath(locale, "/"))}#video`,
    name: locale === "es" ? "Proceso de una obra de Benito Estudio" : "Benito Estudio: making of an artwork",
    description: t.hero.videoAlt,
    thumbnailUrl: img(site.hero.videoPoster),
    contentUrl: img(site.hero.video),
    uploadDate: site.hero.videoPublished,
    duration: site.hero.videoDuration,
    inLanguage: lang(locale),
    creator: { "@id": ids.persona },
    publisher: { "@id": ids.organizacion },
  };
}

/** Migas de pan: [{ name, path }] desde la home */
export function breadcrumb(locale: Locale, homeName: string, items: { name: string; path: string }[]) {
  const all = [{ name: homeName, path: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(localePath(locale, it.path)),
    })),
  };
}

/** Preguntas frecuentes (el mismo texto que se ve en la página) */
export function faqPage(locale: Locale, path: string, items: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${abs(localePath(locale, path))}#faq`,
    inLanguage: lang(locale),
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/** Una obra */
export function obraSchema(locale: Locale, t: Dictionary, obra: Obra) {
  const url = abs(localePath(locale, `/obras/${obra.slug}`));
  return {
    "@type": "VisualArtwork",
    "@id": `${url}#obra`,
    name: obra.titulo,
    url,
    image: obra.fotos.map((f) => img(f.src)),
    description: obra.descripcion?.[locale],
    artform: t.obras.categories[obra.categoria],
    ...(obra.tecnica && { artMedium: obra.tecnica[locale] }),
    ...(obra.anio && { dateCreated: String(obra.anio) }),
    ...(obra.medidas && {
      size: formatMedidas(obra.medidas, locale),
      width: { "@type": "QuantitativeValue", value: obra.medidas[0], unitCode: "MTR", unitText: "m" },
      height: { "@type": "QuantitativeValue", value: obra.medidas[1], unitCode: "MTR", unitText: "m" },
    }),
    creator: { "@id": ids.persona },
    provider: { "@id": ids.organizacion },
    inLanguage: lang(locale),
  };
}

/** Listado de obras de la galería */
export function obrasList(locale: Locale, t: Dictionary, obras: Obra[]) {
  return {
    "@type": "ItemList",
    "@id": `${abs(localePath(locale, "/obras"))}#galeria`,
    name: t.obrasPage.galleryTitle,
    numberOfItems: obras.length,
    itemListElement: obras.map((o, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(localePath(locale, `/obras/${o.slug}`)),
      name: `${o.titulo} · ${t.obras.categories[o.categoria]}${o.medidas ? ` · ${formatMedidas(o.medidas, locale)}` : ""}`,
      image: img(o.fotos[0].src),
    })),
  };
}

