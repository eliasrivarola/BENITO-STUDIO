import { formatMedidas, obras, series } from "@/data/obras";
import { proceso } from "@/data/proceso";
import { seo } from "@/data/seo";
import { site } from "@/data/site";
import { localePath } from "@/i18n/config";
import es from "@/i18n/dictionaries/es";

/**
 * /llms.txt (estándar https://llmstxt.org): resumen en Markdown del estudio,
 * sus servicios, páginas clave, obras, preguntas frecuentes y contacto, para que
 * los motores de respuesta con IA lo lean y lo citen. Se arma con los mismos
 * datos del sitio, así se actualiza solo. Se genera estático en el build.
 */
export const dynamic = "force-static";

const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;
const plain = (s: string) => s.replace(/\*/g, "");

export function GET() {
  const t = es;
  const perfiles = [site.instagram.url, ...Object.values(seo.sameAs)].filter(Boolean);
  const seriesUsadas = [...new Set(obras.map((o) => o.serie))].map((k) => series[k]);

  const md = `# ${site.name}

> ${site.name} es el estudio de ${site.artist}, arquitecta y artista de ${site.city}. Crea obras de arte abstracto a medida (pintura, arte en metal y escultura) e interiorismo virtual, pensados según la proporción, la escala y la luz de cada espacio. Las obras se encargan por WhatsApp a partir de una foto de la pared, con un montaje digital previo, y se envían a todo el país.

## Qué hace el estudio

- **Arte a medida (servicio principal):** ${t.obrasPage.intro} Obras a medida desde $${seo.precioDesdeARS.toLocaleString("es-AR")} ARS, según el tamaño. Realización en alrededor de 20 días corridos. Pago por transferencia o efectivo: 50% al encargar y 50% al recibir. Envíos a todo el país, en bastidor, con costo aparte.
- **Interiorismo virtual:** ${t.interiorismoPage.paraQuien.text.replace(/\*/g, "")} Incluye: ${t.interiorismoPage.incluye.items.map((i) => i.charAt(0).toLowerCase() + i.slice(1)).join("; ")}. Valor: ${t.interiorismoPage.valor.text}
- **Para profesionales:** arte a medida para arquitectos, interioristas y locales de decoración, con montajes digitales para presentar a sus clientes.

## Cómo encargar una obra

${t.encargar.steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`).join("\n")}

Precio de referencia: obras a medida desde ${seo.precioDesdeARS.toLocaleString("es-AR")} ARS, según el tamaño.

## De la idea al lienzo (cómo se hace una obra)

${proceso.map((p, i) => `${i + 1}. ${p.caption.es}`).join("\n")}

## Interiorismo: cómo funciona

${t.interiorismoPage.como.steps.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`).join("\n")}

Proyectos de interiorismo del estudio: ${site.interiorismo.proyectos.map((p) => p.alt.es.charAt(0).toLowerCase() + p.alt.es.slice(1)).join("; ")}.

## Páginas principales

- [Inicio](${abs("/")}): ${t.meta.description}
- [Obras](${abs("/obras")}): ${t.obrasPage.meta.description}
- [Interiorismo](${abs("/interiorismo")}): ${t.interiorismoPage.meta.description}
- [Estudio](${abs("/estudio")}): ${t.estudio.meta.description}
- [Para profesionales](${abs("/profesionales")}): ${t.profesionales.meta.description}
- Versión en inglés: [${abs("/en")}](${abs("/en")})

## Obras

Las obras se nombran por serie y número (series: ${seriesUsadas.join(", ")}). Todas se pueden encargar a medida: las medidas indicadas son las de la obra original y cada encargo se adapta a tu pared.

${obras.map((o) => `- [${o.titulo}](${abs(localePath("es", `/obras/${o.slug}`))}): ${t.obras.categories[o.categoria]}${o.medidas ? `, ${formatMedidas(o.medidas, "es")}` : ""}${o.descripcion ? `. ${o.descripcion.es}` : ""}`).join("\n")}

## Preguntas frecuentes: arte a medida

${t.obrasPage.faq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Preguntas frecuentes: interiorismo

${t.interiorismoPage.faq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Sobre la artista

${plain(t.estudio.manifesto)} ${t.estudio.paragraphs.join(" ")}

## Contacto

- WhatsApp: ${site.whatsappDisplay} (https://wa.me/${site.whatsapp})
- Mail: ${site.email}
- Instagram: ${site.instagram.handle} (${site.instagram.url})
- Ubicación: ${site.city}. Envíos de obras a todo el país; el interiorismo es en modalidad virtual.
${perfiles.length > 1 ? `- Otros perfiles: ${perfiles.slice(1).join(", ")}\n` : ""}`;

  return new Response(md, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
