import type { Metadata } from "next";
import Link from "next/link";
import Estudio from "@/components/Estudio";
import FillParagraph from "@/components/FillParagraph";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import WhatsAppLink from "@/components/WhatsAppLink";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/meta";
import { breadcrumb, ids, webPage } from "@/lib/schema";
import { site } from "@/data/site";
import { plain } from "@/components/Rich";
import styles from "../inner.module.css";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = getDictionary(locale).estudio.meta;
  return pageMetadata(locale, "/estudio", meta, { image: { url: site.og.estudio, alt: meta.title } });
}

/** /estudio — Josefina como arquitecta y artista. */
export default async function EstudioPage({ params }: Params) {
  const { locale: l } = await params;
  const locale = (isLocale(l) ? l : "es") as Locale;
  const t = getDictionary(locale);
  const e = t.estudio;

  return (
    <main id="main">
      <PageIntro title={e.title} intro={e.role} />

      {/* Manifiesto: se rellena con el scroll (protagonista) */}
      <section className="section">
        <div className="container">
          <FillParagraph text={e.manifesto} className={`serif ${styles.manifesto}`} />
        </div>
      </section>

      {/* Presentación, foto y principios */}
      <section className={`section ${styles.alt}`}>
        <div className="container">
          <Estudio t={e} alt={plain(e.title)} />
        </div>
      </section>

      {/* Cierre: los dos caminos, en botones separados */}
      {/* "Contacto" del menú baja acá */}
      <section id="contacto" className={`section ${styles.band}`}>
        <div className={`container ${styles.bandInner}`}>
          <h2 className="serif">{t.float.arte.title}</h2>
          <WhatsAppLink message={t.whatsapp.arte} service="arte" source="estudio-cierre" className="btn">
            {e.cta}
          </WhatsAppLink>
        </div>
        <div className={`container ${styles.bandInner} ${styles.bandNext}`}>
          <h2 className="serif">{t.float.interiorismo.title}</h2>
          <Link href={localePath(locale, "/interiorismo")} className="label ulink">
            {t.hero.secondary} →
          </Link>
        </div>
      </section>
      <JsonLd
        data={[
          breadcrumb(locale, t.a11y.home, [{ name: t.nav.estudio, path: "/estudio" }]),
          webPage(locale, "/estudio", e.meta, { type: "AboutPage", image: site.sobreImage, about: ids.persona, extra: { mainEntity: { "@id": ids.persona } } }),
        ]}
      />
    </main>
  );
}
