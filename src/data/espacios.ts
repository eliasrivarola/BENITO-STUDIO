import type { Localized } from "@/i18n/config";

/**
 * Espacios reales: obras instaladas y proyectos de interiorismo.
 * `tipo` define la etiqueta chica ("Obra" / "Interiorismo").
 * ⚠️ Lugares, testimonios y proyectos de interiorismo A CONFIRMAR: no inventar.
 *    Un espacio sin `src` se muestra como lugar reservado, listo para cargar.
 */
export interface Espacio {
  tipo: "obra" | "interiorismo";
  src?: string;
  ratio: number;
  alt?: Localized;
  lugar: string;
  obra?: string; // slug de la obra (opcional)
  label?: Localized; // etiqueta vertical (técnica o medida)
  testimonio?: Localized;
  cliente?: string;
}

export const espacios: Espacio[] = [
  {
    tipo: "obra",
    src: "/obras/formas-blancas-sobre-sillon.webp",
    ratio: 2400 / 1714,
    alt: { es: "Obra de formas blancas sobre un sillón de lino claro", en: "White-shapes piece above a light linen sofa" },
    lugar: "[A CONFIRMAR]",
    obra: "formas-blancas",
    label: { es: "Acrílico sobre lino", en: "Acrylic on linen" },
  },
  {
    tipo: "obra",
    src: "/espacios/lineas-comedor-planta.webp",
    ratio: 1086 / 1448,
    alt: { es: "Obra de líneas cruzadas en un comedor con mesa de madera", en: "Crossed-lines piece in a dining room with a wooden table" },
    lugar: "[A CONFIRMAR]",
    obra: "lineas",
  },
  {
    // Lugar reservado para el primer proyecto de interiorismo
    tipo: "interiorismo",
    ratio: 4 / 5,
    lugar: "[A CONFIRMAR]",
  },
  {
    tipo: "obra",
    src: "/espacios/formas-blancas-comedor.webp",
    ratio: 1092 / 1440,
    alt: { es: "Obra de formas blancas en un comedor luminoso", en: "White-shapes piece in a bright dining room" },
    lugar: "[A CONFIRMAR]",
    obra: "formas-blancas",
  },
];
