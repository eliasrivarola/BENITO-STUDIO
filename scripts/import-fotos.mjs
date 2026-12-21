/**
 * Importa las fotos de la carpeta de origen a /public, optimizadas para web.
 *
 *   npm run fotos
 *
 * - La carpeta de origen es SOLO LECTURA: este script nunca la modifica.
 * - Genera WebP (ancho máx. 2400 px) con nombres descriptivos en minúsculas.
 * - También genera recortes (obras de frente y detalles de textura) y
 *   miniaturas de 900 px para el carrusel 3D.
 * Para sumar una foto: agregala a la lista FOTOS o RECORTES y volvé a correrlo.
 */
import sharp from "sharp";
import heicConvert from "heic-convert";
import { readFile } from "node:fs/promises";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const SRC = "C:/Users/josef/OneDrive/Desktop/ELIAS/fotos-benito";
const OUT = path.resolve("public");

/** [archivo de origen, destino en /public] */
const FOTOS = [
  ["hero.jpg", "hero/artista-caminando-frente-a-obras"],
  ["Galería minimalista de acuarelas enmarcadas.png", "proceso/serie-acuarelas-en-el-piso"],
  ["Imagen de ChatGPT 6 oct 2026, 01_18_18 p.m..png", "espacios/acuarela-comedor-calido"],
  ["Imagen de ChatGPT 6 oct 2026, 01_24_43 p.m..png", "obras/trazos-living-sillon-cuero"],
  ["Imagen de ChatGPT 6 oct 2026, 11_23_51 a.m..png", "obras/formas-blancas-living"],
  ["Imagen de ChatGPT 6 oct 2026, 11_32_12 a.m..png", "obras/acuarela-living-ventanal"],
  ["Imagen de ChatGPT 6 oct 2026, 11_37_48 a.m..png", "obras/trazos-living-sofa"],
  ["Imagen de ChatGPT 6 oct 2026, 11_51_28 a.m..png", "obras/trazos-comedor"],
  ["Imagen de ChatGPT 6 oct 2026, 11_56_22 a.m..png", "obras/lineas-comedor-ventana"],
  ["Imagen de ChatGPT 6 oct 2026, 11_59_59 a.m..png", "espacios/formas-blancas-comedor"],
  ["Imagen de ChatGPT 6 oct 2026, 12_15_52 p.m..png", "espacios/lineas-comedor-planta"],
  ["Imagen de ChatGPT 6 oct 2026, 12_21_33 p.m..png", "obras/formas-blancas-comedor-lampara"],
  ["Interior minimalista con arte enmarcado en madera.png", "espacios/acuarela-pared-hormigon"],
  ["CONCEPTUAL/Shooting Benito 098A3320.jpg", "proceso/espatula-sobre-lienzo"],
  ["Shooting Benito2821.jpg", "proceso/obras-apoyadas-en-el-taller"],
  ["Shooting Benito2851.jpg", "obras/formas-blancas-sobre-sillon"],
  // OBRAS EN ESPACIO (las que no estaban ya importadas desde la raíz)
  ["OBRAS EN ESPACIO/Dormitorio cálido con arte abstracto.png", "espacios/dormitorio-acuarela-tierra"],
  ["OBRAS EN ESPACIO/Living minimalista con arte abstracto.png", "espacios/living-gesto-tinta"],
  ["OBRAS EN ESPACIO/Sala minimalista con arte abstracto.png", "espacios/sala-trazos-negros"],
  // OBRAS SOLAS: completas, con el fondo de hormigón (todas con el mismo fondo y tamaño, a propósito)
  ["OBRAS SOLAS/Acuarela abstracta en galería de hormigón.png", "obras/solas/acuarela-ocre"],
  ["OBRAS SOLAS/Galería Industrial con Abstracción Monocroma.png", "obras/solas/lineas"],
  ["OBRAS SOLAS/Galería Minimalista con Arte Abstracto.png", "obras/solas/gesto-negro"],
  ["OBRAS SOLAS/Galería de concreto con arte abstracto.png", "obras/solas/diptico-tinta"],
  ["OBRAS SOLAS/Galería industrial con acuarela abstracta.png", "obras/solas/acuarela-tierra"],
  ["OBRAS SOLAS/Galería industrial con arte abstracto en blanco y negro.png", "obras/solas/trazos-negros"],
  ["OBRAS SOLAS/Galería industrial con arte abstracto在天天中彩票.png", "obras/solas/trazos-en-arco"],
  ["OBRAS SOLAS/Galería minimalista con arte abstracto (1).png", "obras/solas/formas-blancas"],
  ["OBRAS SOLAS/Pintura abstracta bajo luz de galería.png", "obras/solas/horizonte-negro"],
  ["OBRAS SOLAS/Pintura abstracta bajo luz industrial.png", "obras/solas/chorreado"],
  ["OBRAS SOLAS/nnnn.png", "obras/solas/gesto-claro"],
  // PASO A PASO (sección "De la idea al lienzo" de la home)
  ["PASO A PASO/CURADO DE LIENZO.PNG", "proceso/paso-1-curado-de-lienzo"],
  ["PASO A PASO/CAPAS Y TINTAS.PNG", "proceso/paso-2-capas-y-tintas"],
  ["PASO A PASO/DETALLES.PNG", "proceso/paso-3-detalles"],
  ["PASO A PASO/SECADO AL SOL.PNG", "proceso/paso-4-secado-al-sol"],
  ["PASO A PASO/LISTA PARA COMPLETAR TU ESPACIO.HEIC", "proceso/paso-5-lista-para-completar-tu-espacio"],
  // 09.12 CAMBIOS: obras nuevas y fotos de "Cómo encargar"
  ["09.12 CAMBIOS/FORMAS 02.png", "obras/solas/formas-planos-traslucidos"],
  ["09.12 CAMBIOS/TINTAS 05.png", "obras/solas/tintas-manchas-negras-y-cafe"],
  ["09.12 CAMBIOS/ESPACIO 1.png", "encargar/paso-1-foto-del-espacio"],
  ["09.12 CAMBIOS/ESPACIO 2.png", "encargar/paso-2-montaje-digital"],
  ["09.12 CAMBIOS/MANOS 1.jpeg", "encargar/paso-4-medicion-del-lienzo"],
  ["09.12 CAMBIOS/BASTIDOR 1.jpeg", "encargar/paso-5-bastidores"],
  // Interiorismo: pasos de "Cómo funciona" y proyectos
  ["09.12 CAMBIOS/REUNION SIN CARGO.png", "interiorismo/paso-1-reunion-sin-cargo"],
  ["09.12 CAMBIOS/PROYECTO A MEDIDA.png", "interiorismo/paso-2-proyecto-a-medida"],
  ["09.12 CAMBIOS/15.12/PROYECTO TERMINADO NUEVO.png", "interiorismo/paso-3-proyecto-terminado"], // versión vertical (15.12)
  ["09.12 CAMBIOS/15.12/PTO NUEVO NUEVO.png", "interiorismo/proyecto-1-oficina-paneles-de-hormigon"], // versión vertical (15.12)
  ["09.12 CAMBIOS/PTO 2.jpeg", "interiorismo/proyecto-2-comedor-lamparas-de-lino"],
  ["09.12 CAMBIOS/PTO 3.jpeg", "interiorismo/proyecto-3-living-biblioteca-de-madera"],
  // ESCULTURAS
  ["ESCULTURAS/Atrio moderno con escultura suspendida y panel gris.png", "esculturas/atrio-discos-suspendidos"],
  ["ESCULTURAS/Escultura de figuras en alambre negro.png", "esculturas/figuras-alambre-negro"],
  ["ESCULTURAS/Escultura geométrica suspendida en hormigón.png", "esculturas/pieza-facetada-suspendida"],
  ["ESCULTURAS/Sala minimalista con arte lineal negro.png", "esculturas/rostros-alambre-sofa"],
  ["ESCULTURAS/WhatsApp Image 2026-10-30 at 7.19.19 AM.jpeg", "esculturas/caballo-metal-detalle"],
  ["ESCULTURAS/WhatsApp Image 2026-10-30 at 7.19.21 AM (1).jpeg", "esculturas/caballos-metal"],
];

/** Recortes: [archivo, destino, { left, top, width, height } en px del original] */
const RECORTES = [
  // Obras de frente, recortadas de la foto de las obras apoyadas
  ["Shooting Benito2821.jpg", "obras/fragmentos-frente", { left: 150, top: 645, width: 1015, height: 1305 }],
  ["Shooting Benito2821.jpg", "obras/formas-blancas-frente", { left: 1185, top: 945, width: 1265, height: 995 }],
  // Detalles de textura (sección oscura después del hero)
  ["Shooting Benito2821.jpg", "texturas/formas-blancas-lino", { left: 1500, top: 1150, width: 620, height: 780 }],
  ["Shooting Benito2821.jpg", "texturas/trazos-capas", { left: 2490, top: 760, width: 520, height: 660 }],
  ["Shooting Benito2821.jpg", "texturas/gesto-negro", { left: 280, top: 700, width: 640, height: 820 }],
  ["Shooting Benito2821.jpg", "texturas/lineas-grafito", { left: 1190, top: 440, width: 500, height: 465 }],
  ["CONCEPTUAL/Shooting Benito 098A3320.jpg", "texturas/espatula-pigmento", { left: 700, top: 1300, width: 1400, height: 1750 }],
];

/** Miniaturas para el carrusel 3D (texturas WebGL livianas). */
const MINIATURAS = [
  // calesita de la home (obras solas)
  "obras/solas/acuarela-ocre",
  "obras/solas/lineas",
  "obras/solas/gesto-negro",
  "obras/solas/trazos-negros",
  "obras/solas/trazos-en-arco",
  "obras/solas/formas-blancas",
  "obras/solas/horizonte-negro",
  "obras/solas/chorreado",
  "obras/formas-blancas-frente",
  "obras/trazos-living-sofa",
  "obras/fragmentos-frente",
  "obras/trazos-living-sillon-cuero",
  "obras/trazos-comedor",
  "obras/lineas-comedor-ventana",
  "obras/acuarela-living-ventanal",
  "espacios/acuarela-pared-hormigon",
  "espacios/acuarela-comedor-calido",
  "espacios/formas-blancas-comedor",
  "obras/formas-blancas-comedor-lampara",
];

/**
 * Imágenes para compartir (Open Graph, 1200×630 JPG): la vista previa del link en
 * WhatsApp, Instagram, Facebook y buscadores. [origen en /public, destino, posición del recorte]
 */
const OG = [
  ["obras/formas-blancas-sobre-sillon", "og/obras", "north"],
  ["espacios/living-gesto-tinta", "og/interiorismo", "centre"],
  ["proceso/obras-apoyadas-en-el-taller", "og/estudio", "centre"],
  ["obras/formas-blancas-living", "og/profesionales", "centre"],
];

async function write(img, dest, width = 2400) {
  const file = path.join(OUT, `${dest}.webp`);
  await mkdir(path.dirname(file), { recursive: true });
  const info = await img
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(file);
  console.log(`✓ ${dest}.webp  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}

/** Abre una foto; las HEIC del iPhone se convierten primero (sharp no las lee). */
async function open(file) {
  if (/\.heic$/i.test(file)) {
    const jpg = await heicConvert({ buffer: await readFile(file), format: "JPEG", quality: 0.92 });
    return sharp(Buffer.from(jpg));
  }
  return sharp(file);
}

for (const [src, dest] of FOTOS) {
  await write(await open(path.join(SRC, src)), dest);
}
for (const [src, dest, box] of RECORTES) {
  await write(sharp(path.join(SRC, src)).extract(box), dest);
}
for (const dest of MINIATURAS) {
  await write(sharp(path.join(OUT, `${dest}.webp`)), `obras/thumbs/${path.basename(dest)}`, 900);
}
for (const [src, dest, position] of OG) {
  const file = path.join(OUT, `${dest}.jpg`);
  await mkdir(path.dirname(file), { recursive: true });
  const info = await sharp(path.join(OUT, `${src}.webp`))
    .resize(1200, 630, { fit: "cover", position })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file);
  console.log(`✓ ${dest}.jpg  ${info.width}×${info.height}  ${Math.round(info.size / 1024)} KB`);
}

/**
 * Imagen para compartir de cada obra (1200×630): la obra entera, centrada sobre el
 * fondo crema del sitio. Se arma con la foto principal de cada obra (obras solas y esculturas).
 */
for (const dir of ["obras/solas", "esculturas"]) {
  for (const f of (await readdir(path.join(OUT, dir))).filter((n) => n.endsWith(".webp"))) {
    const name = path.basename(f, ".webp");
    const file = path.join(OUT, "og/obras", `${name}.jpg`);
    await mkdir(path.dirname(file), { recursive: true });
    const obra = await sharp(path.join(OUT, dir, f)).resize({ height: 560, width: 1000, fit: "inside" }).toBuffer();
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f4efe7" } })
      .composite([{ input: obra, gravity: "centre" }])
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(file);
    console.log(`✓ og/obras/${name}.jpg`);
  }
}
