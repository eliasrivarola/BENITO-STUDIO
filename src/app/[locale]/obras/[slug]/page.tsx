import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ObraFicha from "@/components/obras/ObraFicha";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { formatMedidas, getObra, obras } from "@/data/obras";
import { site } from "@/data/site";
import { isLocale, localePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/meta";
import { breadcrumb, obraSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import styles from "./page.module.css";

type Params = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => obras.map((o) => ({ locale, slug: o.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const obra = getObra(slug);
  if (!obra || !isLocale(locale)) return {};
  const t = getDictionary(locale);
  const categoria = t.obras.categories[obra.categoria];
  // ej. "Formas 01 · Pintura de Josefina Benito" + descripción de ~140–155 caracteres
  const title = `${obra.titulo} · ${categoria} ${t.obras.metaBy} ${site.artist}`;
  // descripción + medidas (si están) + cierre; si pasa de ~155 caracteres, cierre más corto
  const medidas = obra.medidas ? ` ${formatMedidas(obra.medidas, locale)}.` : "";
  const base = obra.descripcion ? `${obra.descripcion[locale]}${medidas}` : "";
  let description = base ? `${base} ${t.obras.metaTail}` : `${t.obras.metaTail} ${t.obras.metaNoDesc}`;
  if (description.length > 155 && base) description = `${base} ${t.obras.metaTailShort}`;
  if (description.length > 160 && base) description = `${obra.descripcion![locale]} ${t.obras.metaTailShort}`;
  const foto = obra.fotos[0];
  // si con " — Benito Estudio" pasa de 60 caracteres, va sin sufijo (ya nombra a la artista)
  const absolute = title.length + " — Benito Estudio".length > 60;
  return pageMetadata(locale, `/obras/${obra.slug}`, { title, description }, {
    // imagen para compartir 1200×630 (la obra entera sobre fondo crema), generada con `npm run fotos`
    image: { url: `/og/obras/${foto.src.split("/").pop()!.replace(".webp", ".jpg")}`, alt: foto.alt[locale], width: 1200, height: 630 },
    type: "article",
    absolute,
  });
}

export default async function ObraPage({ params }: Params) {
  const { locale: l, slug } = await params;
  const obra = getObra(slug);
  if (!obra || !isLocale(l)) notFound();
  const locale: Locale = l;
  const t = getDictionary(locale);
  const idx = obras.indexOf(obra);
  const related = [1, 2, 3].map((n) => obras[(idx + n) % obras.length]);

  return (
    <main className={styles.main}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          {obra.fotos.map((f, i) => (
            <Reveal key={f.src} className={styles.frame} style={{ aspectRatio: f.ratio }}>
              <div className={styles.inner}>
                <Image
                  src={f.src}
                  alt={f.alt[locale]}
                  fill
                  sizes="(max-width: 900px) 100vw, 58vw"
                  quality={80}
                  priority={i === 0}
                />
              </div>
            </Reveal>
          ))}
        </div>

        <aside className={styles.info}>
          <Link href={`${localePath(locale, "/")}#obras`} className="label ulink">
            ← {t.obras.back}
          </Link>
          <SplitReveal as="h1" className={`serif ${styles.title}`} scroll={false}>
            {obra.titulo}
          </SplitReveal>
          {obra.descripcion && <p className={styles.desc}>{obra.descripcion[locale]}</p>}

          <ObraFicha obra={obra} locale={locale} t={t.obras} className={styles.specs} />

          <WhatsAppLink message={`${t.whatsapp.obra} "${obra.titulo}"`} service="arte" source="obra-page" className={`btn ${styles.cta}`}>
            {obra.estado === "disponible" ? t.obras.ask : t.obras.askSimilar}
          </WhatsAppLink>
          <p className="label muted">{t.encargar.price}</p>
        </aside>
      </div>

      <section className={`container ${styles.related}`}>
        <p className="label">{t.obras.related}</p>
        <ul>
          {related.map((o) => (
            <li key={o.slug}>
              <Link href={localePath(locale, `/obras/${o.slug}`)} className={styles.relatedCard}>
                <div className={styles.relatedImg}>
                  <Image src={o.fotos[0].src} alt={o.fotos[0].alt[locale]} fill sizes="(max-width: 900px) 33vw, 22vw" />
                </div>
                <span className="serif">{o.titulo}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        data={[
          obraSchema(locale, t, obra),
          breadcrumb(locale, t.a11y.home, [
            { name: t.nav.obras, path: "/obras" },
            { name: obra.titulo, path: `/obras/${obra.slug}` },
          ]),
        ]}
      />
    </main>
  );
}
