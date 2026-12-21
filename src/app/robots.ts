import type { MetadataRoute } from "next";
import { seo } from "@/data/seo";
import { site } from "@/data/site";

/**
 * robots.txt: todo el sitio se puede rastrear (no hay áreas privadas).
 * Se nombra a los buscadores y a los rastreadores de IA para dejar el permiso
 * explícito. Solo se excluye la página interna de muestra tipográfica.
 */
const PRIVADO = ["/tipografias", "/en/tipografias"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVADO },
      ...seo.bots.map((bot) => ({ userAgent: bot, allow: "/", disallow: PRIVADO })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
