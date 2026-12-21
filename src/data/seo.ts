/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN SEO / GEO CENTRALIZADA
 *  Datos que usan los datos estructurados (JSON-LD), /llms.txt y robots.txt.
 *  Los contactos y el dominio salen de src/data/site.ts.
 *
 *  ⚠️ PENDIENTES (vacío = no se publica, no se inventa):
 *   - sameAs: otros perfiles oficiales además de Instagram.
 *   - googleBusinessProfile: link al perfil de Google Business, si se crea.
 *   - verificación de Google Search Console / Bing (ver `verification`).
 * ─────────────────────────────────────────────────────────────
 */
export const seo = {
  /** Perfiles oficiales (se suman a Instagram en `sameAs`). Dejar "" si no existen. */
  sameAs: {
    facebook: "", // [A COMPLETAR] ej. https://www.facebook.com/benito.estudio
    pinterest: "", // [A COMPLETAR]
    linkedin: "", // [A COMPLETAR] perfil de Josefina, si aplica
    googleBusinessProfile: "", // [A COMPLETAR] link de Google Maps del negocio
  },
  /** Ubicación: solo ciudad y provincia (no hay dirección pública). */
  address: {
    addressLocality: "Córdoba",
    addressRegion: "Córdoba",
    addressCountry: "AR",
  },
  /** Zona donde se ofrecen los servicios (envíos de obras: todo el país) */
  areaServed: { "@type": "Country", name: "Argentina" },
  /** Precio de referencia de obras a medida (dato confirmado en CLAUDE.md) */
  precioDesdeARS: 300000,
  /**
   * Códigos de verificación de buscadores (meta tags). Se obtienen al dar de alta
   * el sitio en Google Search Console y Bing Webmaster Tools.
   */
  verification: {
    google: "", // [A COMPLETAR]
    bing: "", // [A COMPLETAR]
  },
  /** Rastreadores de búsqueda e IA a los que se les da permiso explícito en robots.txt */
  bots: ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot"],
} as const;
