import type { Locale, Localized } from "@/i18n/config";

/**
 * ─────────────────────────────────────────────────────────────
 *  OBRAS de Josefina Benito — para sumar una obra, copiá un bloque.
 *  Las fotos se importan con `npm run fotos` (scripts/import-fotos.mjs).
 *  La primera foto es la principal (obra sola); las siguientes, la obra en espacios.
 *
 *  - `destacada: true` → aparece en la calesita de la home (máximo 8).
 *  - `thumb` → versión liviana para la calesita 3D (si falta, usa la primera foto).
 *
 *  NOMBRES: cada obra tiene una `serie` y el sitio la numera sola según el
 *  orden en este archivo ("Trazos 01", "Trazos 02"…). Para no cambiar números,
 *  sumá las obras nuevas al final. Si una obra tiene nombre propio, poné
 *  `titulo: "…"` y reemplaza al automático.
 *
 *  MEDIDAS: en metros, ancho y alto → `medidas: [1.6, 1.0]`.
 *  Si un dato no está, dejalo vacío y el sitio no lo muestra.
 * ─────────────────────────────────────────────────────────────
 */

export type Categoria = "pintura" | "metal" | "escultura";
export type Estado = "disponible" | "vendida" | "encargo";

/** Series (familias de obras): el nombre que se usa en el título automático */
export const series = {
  formas: "Formas",
  aerosol: "Aerosol",
  tintas: "Tintas",
  gestos: "Gestos",
  caballo: "Caballo",
  gente: "Gente",
  caras: "Caras",
  piedra: "Piedra",
  nubes: "Nubes",
} as const;
export type Serie = keyof typeof series;

export interface Foto {
  src: string;
  alt: Localized;
  /** Proporción ancho/alto de la foto (ej. 4/5). Evita saltos al cargar. */
  ratio: number;
}

export interface Obra {
  /** Identificador para la URL: /obras/<slug>. Sin espacios ni tildes. */
  slug: string;
  /** Título: se arma solo con la serie y el número (ver arriba) */
  titulo: string;
  serie: Serie;
  categoria: Categoria;
  anio?: number;
  /** Dimensiones en metros, en el orden en que se informan. Se muestran como "1,60 × 1,00 m". */
  medidas?: [number, number];
  tecnica?: Localized;
  descripcion?: Localized;
  fotos: Foto[];
  thumb?: string;
  destacada?: boolean;
  estado: Estado;
}

export const categorias: Categoria[] = ["pintura", "metal", "escultura"];

/** Fotos de OBRAS SOLAS: todas con el mismo fondo de hormigón y el mismo tamaño */
const SOLA = 1086 / 1448;

/** Fotos de espacios que se repiten en varias obras */
const ESP = {
  formasSillon: { src: "/obras/formas-blancas-sobre-sillon.webp", ratio: 2400 / 1714, alt: { es: "Obra de formas blancas colgada sobre un sillón de lino claro", en: "White-shapes piece above a light linen sofa" } },
  formasLiving: { src: "/obras/formas-blancas-living.webp", ratio: 1106 / 1422, alt: { es: "Obra de formas blancas en un living con sofá gris", en: "White-shapes piece in a living room with a grey sofa" } },
  formasComedor: { src: "/obras/formas-blancas-comedor-lampara.webp", ratio: 1122 / 1402, alt: { es: "Obra de formas blancas sobre una mesa redonda con flores", en: "White-shapes piece above a round table with flowers" } },
};

/** Datos tal como se cargan: el título es opcional (si falta, se arma solo). */
type ObraDatos = Omit<Obra, "titulo"> & { titulo?: string };

const datos: ObraDatos[] = [
  /* ───────── Pinturas (obras solas) ───────── */
  {
    slug: "formas-blancas",
    serie: "formas",
    categoria: "pintura",
    medidas: [1.6, 1.0],
    descripcion: { es: "Formas orgánicas en blanco sobre lino crudo.", en: "Organic white shapes on raw linen." },
    fotos: [
      { src: "/obras/solas/formas-blancas.webp", ratio: SOLA, alt: { es: "Pintura de formas orgánicas blancas sobre lino crudo", en: "Painting of white organic shapes on raw linen" } },
      ESP.formasSillon,
      ESP.formasLiving,
      ESP.formasComedor,
    ],
    thumb: "/obras/thumbs/formas-blancas.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "trazos-en-arco",
    serie: "aerosol",
    categoria: "pintura",
    medidas: [1.1, 1.4],
    descripcion: { es: "Gestos negros en arco sobre capas de blanco y gris.", en: "Black arching gestures over layers of white and grey." },
    fotos: [
      { src: "/obras/solas/trazos-en-arco.webp", ratio: SOLA, alt: { es: "Pintura de trazos negros en arco sobre capas claras", en: "Painting of black arching strokes over light layers" } },
      { src: "/obras/trazos-living-sillon-cuero.webp", ratio: 1122 / 1402, alt: { es: "Obra de trazos negros en arco en un living con sillón de cuero", en: "Piece with black arching strokes in a living room with a leather armchair" } },
    ],
    thumb: "/obras/thumbs/trazos-en-arco.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "acuarela-ocre",
    serie: "tintas",
    categoria: "pintura",
    medidas: [0.9, 1.6],
    descripcion: { es: "Aguadas en ocre, rosa y gris, de formato vertical.", en: "Ochre, pink and grey washes in a vertical format." },
    fotos: [{ src: "/obras/solas/acuarela-ocre.webp", ratio: SOLA, alt: { es: "Pintura vertical en tintas ocre, rosa y gris", en: "Vertical painting in ochre, pink and grey inks" } }],
    thumb: "/obras/thumbs/acuarela-ocre.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "lineas",
    serie: "aerosol",
    categoria: "pintura",
    medidas: [1.2, 1.7],
    descripcion: { es: "Líneas cruzadas en aerosol sobre lienzo claro.", en: "Crossed spray-paint lines on a light canvas." },
    fotos: [
      { src: "/obras/solas/lineas.webp", ratio: SOLA, alt: { es: "Pintura de líneas cruzadas en aerosol sobre lienzo claro", en: "Painting of crossed spray-paint lines on a light canvas" } },
      { src: "/espacios/lineas-comedor-planta.webp", ratio: 1086 / 1448, alt: { es: "Obra de líneas cruzadas en un comedor con mesa de madera y planta", en: "Crossed-lines piece in a dining room with a wooden table and plant" } },
    ],
    thumb: "/obras/thumbs/lineas.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "gesto-negro",
    serie: "gestos",
    categoria: "pintura",
    medidas: [1.3, 1.5],
    descripcion: { es: "Una franja negra de pincel ancho atraviesa un fondo beige.", en: "A wide black brushstroke crosses a beige ground." },
    fotos: [{ src: "/obras/solas/gesto-negro.webp", ratio: SOLA, alt: { es: "Pintura con una franja negra sobre fondo beige", en: "Painting with a black band on a beige ground" } }],
    thumb: "/obras/thumbs/gesto-negro.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "trazos-negros",
    serie: "aerosol",
    categoria: "pintura",
    medidas: [0.9, 1.2],
    descripcion: { es: "Trazos negros en aerosol sobre blanco, en dos bandas.", en: "Black spray strokes on white, in two bands." },
    fotos: [
      { src: "/obras/solas/trazos-negros.webp", ratio: SOLA, alt: { es: "Pintura vertical de trazos negros sobre blanco", en: "Vertical painting of black strokes on white" } },
      { src: "/espacios/sala-trazos-negros.webp", ratio: 1086 / 1448, alt: { es: "Obra de trazos negros en una sala con sofá claro", en: "Black-strokes piece in a living room with a light sofa" } },
    ],
    thumb: "/obras/thumbs/trazos-negros.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "horizonte",
    serie: "gestos",
    categoria: "pintura",
    medidas: [1.2, 1.6],
    descripcion: { es: "Una franja negra horizontal con chorreados sobre fondo claro.", en: "A horizontal black band with drips on a light ground." },
    fotos: [{ src: "/obras/solas/horizonte-negro.webp", ratio: SOLA, alt: { es: "Pintura con una franja negra horizontal y chorreados", en: "Painting with a horizontal black band and drips" } }],
    thumb: "/obras/thumbs/horizonte-negro.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "chorreado",
    serie: "tintas",
    categoria: "pintura",
    medidas: [1.2, 1.8],
    descripcion: { es: "Salpicaduras de tinta negra y óxido sobre fondo tierra.", en: "Black ink and rust splatters on an earthy ground." },
    fotos: [{ src: "/obras/solas/chorreado.webp", ratio: SOLA, alt: { es: "Pintura con salpicaduras de tinta negra y óxido", en: "Painting with black ink and rust splatters" } }],
    thumb: "/obras/thumbs/chorreado.webp",
    destacada: true,
    estado: "encargo",
  },
  {
    slug: "diptico-de-tinta",
    serie: "tintas",
    categoria: "pintura",
    medidas: [0.8, 1.2],
    descripcion: { es: "Dos piezas: un gesto de tinta y una mancha difuminada.", en: "Two pieces: an ink gesture and a soft stain." },
    fotos: [{ src: "/obras/solas/diptico-tinta.webp", ratio: SOLA, alt: { es: "Díptico con un gesto de tinta y una mancha gris", en: "Diptych with an ink gesture and a grey stain" } }],
    estado: "encargo",
  },
  {
    slug: "acuarela-tierra",
    serie: "tintas",
    categoria: "pintura",
    medidas: [1.5, 1.0],
    descripcion: { es: "Suaves manchas negras sobre lienzo café.", en: "Soft black stains on a brown canvas." },
    fotos: [{ src: "/obras/solas/acuarela-tierra.webp", ratio: SOLA, alt: { es: "Pintura horizontal con suaves manchas negras sobre lienzo café", en: "Horizontal painting with soft black stains on a brown canvas" } }],
    estado: "encargo",
  },
  {
    slug: "gesto-claro",
    serie: "gestos",
    categoria: "pintura",
    medidas: [1.5, 1.0],
    descripcion: { es: "Franjas firmes color gris sobre lienzo claro.", en: "Firm grey bands on a light canvas." },
    fotos: [{ src: "/obras/solas/gesto-claro.webp", ratio: SOLA, alt: { es: "Pintura de franjas grises superpuestas sobre lienzo claro", en: "Painting of overlapping grey bands on a light canvas" } }],
    estado: "encargo",
  },
  {
    slug: "fragmentos",
    serie: "formas",
    categoria: "pintura",
    medidas: [1.5, 1.0],
    descripcion: { es: "Planos traslúcidos sobre lino claro.", en: "Translucent planes on light linen." },
    fotos: [{ src: "/obras/solas/formas-planos-traslucidos.webp", ratio: SOLA, alt: { es: "Pintura de planos traslúcidos en beige con formas negras, sobre lino claro", en: "Painting of translucent beige planes with black shapes on light linen" } }],
    estado: "encargo",
  },
  {
    slug: "tintas-manchas-negras-y-cafe",
    serie: "tintas",
    categoria: "pintura",
    medidas: [0.9, 1.6],
    descripcion: { es: "Manchas negras y café sobre lienzo claro.", en: "Black and brown stains on a light canvas." },
    fotos: [{ src: "/obras/solas/tintas-manchas-negras-y-cafe.webp", ratio: SOLA, alt: { es: "Pintura horizontal con manchas negras y café sobre lienzo claro", en: "Horizontal painting with black and brown stains on a light canvas" } }],
    estado: "encargo",
  },

  /* ───────── Arte en metal ───────── */
  {
    slug: "caballos",
    serie: "caballo",
    categoria: "metal",
    descripcion: { es: "Caballo dibujado en línea de hierro negro.", en: "A horse drawn in black iron line." },
    fotos: [
      { src: "/esculturas/caballos-metal.webp", ratio: 2338 / 3599, alt: { es: "Caballos dibujados en línea de hierro negro, sobre bases", en: "Horses drawn in black iron line, on bases" } },
      { src: "/esculturas/caballo-metal-detalle.webp", ratio: 2266 / 4029, alt: { es: "Detalle de un caballo de hierro con la firma Benito", en: "Detail of an iron horse with the Benito signature" } },
    ],
    estado: "encargo",
  },
  {
    slug: "figuras",
    serie: "gente",
    categoria: "metal",
    descripcion: { es: "Figuras humanas en alambre negro.", en: "Human figures in black wire." },
    fotos: [{ src: "/esculturas/figuras-alambre-negro.webp", ratio: 1086 / 1448, alt: { es: "Escultura de pared con figuras humanas de alambre negro", en: "Wall sculpture with human figures in black wire" } }],
    estado: "encargo",
  },
  {
    slug: "rostros",
    serie: "caras",
    categoria: "metal",
    descripcion: { es: "Rostros dibujados con línea continua en metal.", en: "Faces drawn with one continuous metal line." },
    fotos: [{ src: "/esculturas/rostros-alambre-sofa.webp", ratio: 1086 / 1448, alt: { es: "Rostros de alambre negro sobre un sofá curvo", en: "Black wire faces above a curved sofa" } }],
    estado: "encargo",
  },
  {
    slug: "pieza-facetada",
    serie: "piedra",
    categoria: "metal",
    descripcion: { es: "Volumen metálico con perspectivas.", en: "A metal volume that shifts with each viewpoint." },
    fotos: [{ src: "/esculturas/pieza-facetada-suspendida.webp", ratio: 1086 / 1448, alt: { es: "Volumen facetado de metal suspendido", en: "Faceted metal volume hanging" } }],
    estado: "encargo",
  },

  /* ───────── Escultura ───────── */
  {
    slug: "discos-suspendidos",
    serie: "nubes",
    categoria: "escultura",
    descripcion: { es: "Dispositivos colgantes traslúcidos.", en: "Translucent hanging pieces." },
    fotos: [{ src: "/esculturas/atrio-discos-suspendidos.webp", ratio: 1113 / 1414, alt: { es: "Piezas traslúcidas suspendidas en un atrio", en: "Translucent pieces suspended in an atrium" } }],
    estado: "encargo",
  },
];

/** "1,60 × 1,00 m" (es) · "1.60 × 1.00 m" (en) */
export function formatMedidas(m: [number, number], locale: Locale) {
  const f = (n: number) => n.toLocaleString(locale === "es" ? "es-AR" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${f(m[0])} × ${f(m[1])} m`;
}

/** Obras con su título final: "Serie NN", numerado por serie en orden de carga. */
export const obras: Obra[] = (() => {
  const contador: Partial<Record<Serie, number>> = {};
  return datos.map((o) => {
    const n = (contador[o.serie] = (contador[o.serie] ?? 0) + 1);
    return { ...o, titulo: o.titulo ?? `${series[o.serie]} ${String(n).padStart(2, "0")}` };
  });
})();

export function getObra(slug: string) {
  return obras.find((o) => o.slug === slug);
}

/** Obras de la calesita de la home (máximo 8). */
export function obrasDestacadas() {
  return obras.filter((o) => o.destacada).slice(0, 8);
}

/** Categorías que tienen al menos una obra cargada (el filtro solo muestra estas). */
export function categoriasConObras() {
  return categorias.filter((c) => obras.some((o) => o.categoria === c));
}
