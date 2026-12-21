/**
 * Datos de contacto y configuración general.
 */
export const site = {
  name: "Benito Estudio",
  artist: "Josefina Benito",
  /** Dominio (pendiente de compra): se cambia con la variable NEXT_PUBLIC_SITE_URL */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.benitoestudio.com",
  /** Número en formato internacional, solo dígitos: 54 9 351 XXX XXXX */
  whatsapp: "5493571690867",
  whatsappDisplay: "+54 9 3571 69-0867",
  email: "josefinabenito97@gmail.com",
  instagram: {
    handle: "@benito.estudio",
    url: "https://www.instagram.com/benito.estudio/",
  },
  city: "Córdoba, Argentina",
  timeZone: "America/Argentina/Cordoba",
  ogImage: "/og.jpg",
  /** Imagen para compartir de cada página (1200×630, se generan con `npm run fotos`) */
  og: {
    obras: "/og/obras.jpg",
    interiorismo: "/og/interiorismo.jpg",
    estudio: "/og/estudio.jpg",
    profesionales: "/og/profesionales.jpg",
  },
  /**
   * Hero: el rectángulo central que se expande al hacer scroll.
   * Si `video` tiene valor se usa el video (mp4 liviano, sin audio) con su `videoPoster`
   * mientras carga; si no, se muestra `image`. Para volver a la foto: video = undefined.
   * Video actual: IMG_3529 (09.12 CAMBIOS/15.12/VIDEOS PORTADA): el agua en aerosol
   * deshace una mancha de tinta sobre el lienzo. Escritorio 1600×1000 (16:10),
   * celular 720×1280 (vertical).
   */
  hero: {
    image: "/hero/artista-caminando-frente-a-obras.webp",
    imageRatio: 2400 / 1600,
    video: "/videos/portada-tinta-y-agua.mp4" as string | undefined,
    videoMobile: "/videos/portada-tinta-y-agua-mobile.mp4" as string | undefined, // versión liviana para celular
    videoPoster: "/videos/portada-tinta-y-agua-poster.webp",
    videoRatio: 1, // el rectángulo chico del inicio es cuadrado (el video se recorta al centro)
    videoDuration: "PT9S", // duración (formato ISO), para Google
    videoPublished: "2026-12-21", // fecha en que se sumó el video al sitio
  },
  sobreImage: "/proceso/obras-apoyadas-en-el-taller.webp",
  /** Imágenes de cada paso de "Cómo encargar" (montajes digitales). */
  pasos: [
    "/encargar/paso-1-foto-del-espacio.webp", // 1 · foto y medidas
    "/encargar/paso-2-montaje-digital.webp", // 2 · montaje digital
    "/proceso/serie-acuarelas-en-el-piso.webp", // 3 · elección
    "/encargar/paso-4-medicion-del-lienzo.webp", // 4 · realización
    "/encargar/paso-5-bastidores.webp", // 5 · envío
  ],
  /**
   * "Dos caminos" en la home: miniaturas que aparecen al pasar el mouse.
   * Interiorismo: imagen de un ambiente completo, solo ilustrativa (no es un proyecto).
   */
  caminos: {
    // Arte a medida: obras colgadas en espacios reales (no obras solas)
    arte: ["/obras/formas-blancas-comedor-lampara.webp", "/obras/trazos-living-sillon-cuero.webp", "/espacios/lineas-comedor-planta.webp"],
    // Interiorismo: fotos de espacios completos (después se suman más)
    interiorismo: ["/espacios/dormitorio-acuarela-tierra.webp", "/espacios/living-gesto-tinta.webp", "/espacios/sala-trazos-negros.webp"],
  },
  /** Hero de /obras: collage de 3 obras (slugs de data/obras.ts) */
  obrasHero: ["formas-blancas", "acuarela-ocre", "trazos-negros"],
  /** Página /interiorismo: fotos de espacios completos (ambientación, no son proyectos) */
  interiorismo: {
    hero: "/espacios/living-gesto-tinta.webp",
    paraQuien: "/espacios/acuarela-comedor-calido.webp",
    /** Cómo funciona: reunión sin cargo → proyecto a medida → proyecto terminado */
    pasos: [
      "/interiorismo/paso-1-reunion-sin-cargo.webp",
      "/interiorismo/paso-2-proyecto-a-medida.webp",
      "/interiorismo/paso-3-proyecto-terminado.webp",
    ],
    /** Proyectos de interiorismo del estudio */
    proyectos: [
      {
        src: "/interiorismo/proyecto-1-oficina-paneles-de-hormigon.webp",
        alt: { es: "Oficina con paneles de hormigón, listones de madera y mesa de trabajo junto a un ventanal", en: "Office with concrete panels, wooden slats and a work table by a large window" },
      },
      {
        src: "/interiorismo/proyecto-2-comedor-lamparas-de-lino.webp",
        alt: { es: "Comedor con mesa de madera, sillas enfundadas en blanco y lámparas colgantes de lino", en: "Dining room with a wooden table, white slipcovered chairs and linen pendant lamps" },
      },
      {
        src: "/interiorismo/proyecto-3-living-biblioteca-de-madera.webp",
        alt: { es: "Living con sofá gris, alfombra de yute y biblioteca de madera iluminada", en: "Living room with a grey sofa, jute rug and lit wooden shelving" },
      },
    ],
  },
  /**
   * Miniaturas del listado de categorías (3 por categoría).
   * Metal y escultura: imágenes de ejemplo hasta tener fotos reales.
   */
  categoriaThumbs: {
    pintura: ["/obras/thumbs/formas-blancas-frente.webp", "/obras/thumbs/fragmentos-frente.webp", "/obras/thumbs/trazos-living-sofa.webp"],
    metal: ["/placeholders/metal-1.webp", "/placeholders/metal-2.webp", "/placeholders/metal-3.webp"],
    escultura: ["/placeholders/escultura-1.webp", "/placeholders/escultura-2.webp", "/placeholders/metal-1.webp"],
  },
} as const;
