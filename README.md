# Benito Estudio — sitio web

Next.js 16 (App Router) · TypeScript · GSAP (ScrollTrigger, SplitText, Flip, CustomEase) · Lenis · React Three Fiber (carrusel 3D, solo desktop) · Embla · CSS Modules.
Bilingüe: español en `/`, inglés en `/en`.

## Correr el proyecto

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
```

## Qué editar (sin tocar componentes)

| Qué | Dónde |
| --- | --- |
| WhatsApp, mail, Instagram, imagen/video del hero | `src/data/site.ts` |
| Obras (título, categoría, medidas, técnica, fotos, estado) | `src/data/obras.ts` |
| Fotos/videos de proceso (taller, jardín) | `src/data/proceso.ts` |
| Espacios reales y testimonios | `src/data/espacios.ts` |
| Todos los textos (ES / EN) | `src/i18n/dictionaries/es.ts` y `en.ts` |
| Imagen del hero, imágenes de los pasos y miniaturas de categorías | `src/data/site.ts` |

**Pendientes marcados con `[A CONFIRMAR]`:** WhatsApp, mail, títulos/medidas/técnica de las obras,
formación de Josefina, lugares y testimonios de Espacios reales, precios en USD y envíos al exterior.

### Sumar una obra
1. Agregá la foto a la carpeta de origen, sumala a `scripts/import-fotos.mjs` y corré `npm run fotos`.
2. Copiá un bloque en `src/data/obras.ts` y completá los datos. `ratio` es ancho/alto de la foto (ej. `4 / 5`).
3. Listo: aparece en la galería, tiene su página `/obras/<slug>` y entra en el sitemap.

### Fotos
Las fotos salen de `C:\Users\josef\OneDrive\Desktop\ELIAS\fotos-benito` (solo lectura).
`npm run fotos` las copia a `public/` en WebP optimizado, con nombres descriptivos, recortes y miniaturas.
Para sumar o cambiar una foto, editá las listas de `scripts/import-fotos.mjs` y volvé a correrlo.
Las imágenes de `public/placeholders/` (arte en metal y escultura) son de ejemplo hasta tener fotos reales.

### Tipografías
Muestra de combinaciones en `/tipografias`. Al elegir una, se cambia en `src/app/[locale]/layout.tsx`.

Videos: mp4 H.264 sin audio, 5–10 s, < 3 MB (hero < 4 MB, con versión vertical para celular).
Van en `public/videos/` y se referencian desde `site.ts` / `proceso.ts`. Se cargan solo cuando entran en pantalla.

## Píxel de Meta
Definí `NEXT_PUBLIC_META_PIXEL_ID` (en `.env.local` o en Vercel → Settings → Environment Variables).
Registra `PageView` y un evento `Contact` en cada clic a WhatsApp (`src/lib/analytics.ts`).

## Deploy en Vercel
1. Subí el repo a GitHub e importalo en Vercel (detecta Next.js solo).
2. Variables: `NEXT_PUBLIC_SITE_URL` (dominio final) y `NEXT_PUBLIC_META_PIXEL_ID`.

## Estructura

```
src/
├─ proxy.ts                  i18n: "/" → es, "/en" → en
├─ app/[locale]/             layout, home, obras/[slug]
├─ app/sitemap.ts, robots.ts
├─ components/               una carpeta plana: componente + .module.css
├─ data/                     contenido editable
├─ i18n/                     config + diccionarios
└─ lib/                      gsap, lenis, intro, whatsapp, analytics
```

## Animaciones (reglas)
- Intro ≤ 1,4 s, una vez por sesión (`sessionStorage`), solo en la home. Un script inline en `<head>`
  decide antes de pintar, así no hay parpadeo. Si el JS falla, se oculta sola a los 3,5 s.
- `prefers-reduced-motion`: sin intro, sin Lenis, sin marquee; todo aparece estático.
- Celular: reveals por palabra en vez de letra, sin parallax ni imagen que sigue al cursor;
  scroll táctil nativo.
- Todas las animaciones usan `gsap.matchMedia()` con las condiciones de `src/lib/gsap.ts`.
