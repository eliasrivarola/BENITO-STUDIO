import type { Localized } from "@/i18n/config";

/**
 * Proceso "De la idea al lienzo": los pasos de una obra (scroll horizontal en desktop).
 * Fotos de la carpeta PASO A PASO (se importan con `npm run fotos`).
 * - `src`: imagen (también se usa como poster del video).
 * - `video`: opcional, mp4 corto, sin audio. Se reproduce solo cuando está en pantalla.
 * - `caption`: el nombre del paso.
 */
export interface ProcesoItem {
  src: string;
  video?: string;
  ratio: number;
  alt: Localized;
  caption: Localized;
}

export const proceso: ProcesoItem[] = [
  {
    src: "/proceso/paso-1-curado-de-lienzo.webp",
    ratio: 859 / 1074,
    alt: { es: "Sombra de una regadera mojando el lienzo crudo al sol", en: "Shadow of a watering can wetting the raw canvas in the sun" },
    caption: { es: "Curado de lienzo", en: "Curing the canvas" },
  },
  {
    src: "/proceso/paso-2-capas-y-tintas.webp",
    ratio: 1206 / 1508,
    alt: { es: "Mancha de tinta negra extendiéndose sobre aguadas tierra", en: "Black ink stain spreading over earth washes" },
    caption: { es: "Capas y tintas", en: "Layers and inks" },
  },
  {
    src: "/proceso/paso-3-detalles.webp",
    ratio: 1206 / 1508,
    alt: { es: "Detalle de aguadas tierra y gotas de tinta sobre el lienzo", en: "Detail of earth washes and ink drops on the canvas" },
    caption: { es: "Detalles", en: "Details" },
  },
  {
    src: "/proceso/paso-4-secado-al-sol.webp",
    ratio: 1206 / 1508,
    alt: { es: "Lienzo secándose al sol sobre el pasto del jardín", en: "Canvas drying in the sun on the garden grass" },
    caption: { es: "Secado al sol", en: "Drying in the sun" },
  },
  {
    src: "/proceso/paso-5-lista-para-completar-tu-espacio.webp",
    ratio: 2400 / 3000,
    alt: { es: "Obra terminada apoyada en el jardín, junto a dos esferas de piedra", en: "Finished piece standing in the garden next to two stone spheres" },
    caption: { es: "Lista para completar tu espacio", en: "Ready to complete your space" },
  },
];
