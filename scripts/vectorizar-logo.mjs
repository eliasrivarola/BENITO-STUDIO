/**
 * Convierte el logo (PNG) de la carpeta de fotos en un SVG vectorial.
 *
 *   npm run logo
 *
 * - La carpeta de origen es SOLO LECTURA: se lee logo.png y no se modifica.
 * - Genera:
 *     public/logo/benito-simbolo.svg   → para usar como archivo
 *     src/components/logo-path.ts      → el trazado, para dibujarlo en línea (menú, intro, footer)
 *     public/logo/favicon-*.png        → favicons en varios tamaños
 * Si cambia el logo, reemplazá logo.png en la carpeta de fotos y volvé a correrlo.
 */
import sharp from "sharp";
import potrace from "potrace";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SRC = "C:/Users/josef/OneDrive/Desktop/ELIAS/fotos-benito/logo.png";
const OUT = path.resolve("public/logo");
const INK = "#141210";
const PAPER = "#f4efe7";

// Transparente → negro sobre blanco, recortado al dibujo
const png = await sharp(SRC).flatten({ background: "#ffffff" }).trim().png().toBuffer();
const { width, height } = await sharp(png).metadata();

const svg = await new Promise((resolve, reject) =>
  potrace.trace(png, { threshold: 128, turdSize: 20, optTolerance: 0.3, color: INK }, (err, out) =>
    err ? reject(err) : resolve(out),
  ),
);
const d = svg.match(/ d="([^"]+)"/)[1];

await mkdir(OUT, { recursive: true });
await writeFile(
  path.join(OUT, "benito-simbolo.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path fill="${INK}" fill-rule="evenodd" d="${d}"/></svg>\n`,
);
await writeFile(
  path.resolve("src/components/logo-path.ts"),
  `// Generado por scripts/vectorizar-logo.mjs a partir de logo.png — no editar a mano.\nexport const LOGO_VIEWBOX = "0 0 ${width} ${height}";\nexport const LOGO_RATIO = ${width} / ${height};\nexport const LOGO_PATH =\n  "${d}";\n`,
);

// Favicons: símbolo centrado sobre blanco roto
for (const size of [16, 32, 48, 180, 512]) {
  const pad = Math.round(size * (size <= 48 ? 0.04 : 0.12));
  // en tamaños chicos se engrosa el trazo (~1 px) para que las líneas no desaparezcan
  const stroke = size <= 48 ? Math.round((width / size) * 0.9) : 0;
  const mark = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-${stroke} -${stroke} ${width + stroke * 2} ${height + stroke * 2}"><path fill="${INK}" stroke="${INK}" stroke-width="${stroke}" stroke-linejoin="round" fill-rule="evenodd" d="${d}"/></svg>`), { density: 600 })
    .resize(size - pad * 2, size - pad * 2, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: PAPER } })
    .composite([{ input: mark, gravity: "center" }])
    .png()
    .toFile(path.join(OUT, `favicon-${size}.png`));
}

console.log(`✓ logo vectorizado (${width}×${height}) y favicons generados`);
