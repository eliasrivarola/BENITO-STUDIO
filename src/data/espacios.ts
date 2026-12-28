import type { Localized } from "@/i18n/config";

/**
 * Espacios reales: obras instaladas y proyectos de interiorismo.
 * `tipo` define la etiqueta chica ("Obra" / "Interiorismo").
 * Lugar, testimonio y cliente son opcionales: solo se muestran si están cargados.
 * Nunca inventarlos ni publicar marcadores "[A CONFIRMAR]".
 */
export interface Espacio {
  tipo: "obra" | "interiorismo";
  src?: string;
  ratio: number;
  alt?: Localized;
  lugar?: string; // ciudad o barrio, cuando esté confirmado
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
    obra: "formas-blancas",
    label: { es: "Acrílico sobre lino", en: "Acrylic on linen" },
  },
  {
    tipo: "obra",
    src: "/espacios/lineas-comedor-planta.webp",
    ratio: 1086 / 1448,
    alt: { es: "Obra de líneas cruzadas en un comedor con mesa de madera", en: "Crossed-lines piece in a dining room with a wooden table" },
    obra: "lineas",
  },
  {
    tipo: "obra",
    src: "/espacios/formas-blancas-comedor.webp",
    ratio: 1092 / 1440,
    alt: { es: "Obra de formas blancas en un comedor luminoso", en: "White-shapes piece in a bright dining room" },
    obra: "formas-blancas",
  },
];
