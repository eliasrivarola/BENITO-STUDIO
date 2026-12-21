import type { Metadata } from "next";
import Link from "next/link";
import Contacto from "@/components/Contacto";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import InfoList from "@/components/InfoList";
import Espacios from "@/components/Espacios";
import ObrasGrid from "@/components/obras/ObrasGrid";
import { IntroCollage } from "@/components/IntroMedia";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import Pasos from "@/components/Pasos";
import Proceso from "@/components/Proceso";
import SectionHead from "@/components/SectionHead";
import WhatsAppLink from "@/components/WhatsAppLink";
import { getObra, obras } from "@/data/obras";
import { site } from "@/data/site";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/meta";
import { breadcrumb, faqPage, obrasList, webPage } from "@/lib/schema";
import styles from "../inner.module.css";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = getDictionary(locale).obrasPage.meta;
  return pageMetadata(locale, "/obras", meta, { image: { url: site.og.obras, alt: meta.title } });
}

/**
 * /obras — Arte a medida (página de destino de la pauta de arte):
 * presentación → galería (filtros con descripción + grilla) → cómo encargar → proceso → espacios reales → envíos → profesionales.
 */
export default async function ObrasPage({ params }: Params) {
  const { locale: l } = await params;
  const locale = (isLocale(l) ? l : "es") as Locale;
  const t = getDictionary(locale);
  const p = t.obrasPage;

  // descripción de cada filtro de la galería
  const descriptions: Record<string, string> = { all: p.allText };
  p.categories.forEach((c) => (descriptions[c.key] = c.text));

  // collage del hero: obras solas con su fondo de hormigón
  const heroImages = site.obrasHero.flatMap((slug) => {
    const o = getObra(slug);
    return o ? [{ src: o.fotos[0].src, alt: o.fotos[0].alt[locale] }] : [];
  });

  return (
    <main id="main">
      <PageIntro title={p.title} intro={p.intro} media={<IntroCollage images={heroImages} />}>
        <WhatsAppLink message={t.whatsapp.arte} service="arte" source="obras-intro" className="btn">
          {p.cta}
        </WhatsAppLink>
      </PageIntro>

      {/* Galería: título grande, filtros con descripción y grilla editorial (protagonista) */}
      <section id="galeria" className={`${styles.section} ${styles.gallery}`} aria-labelledby="galeria-title">
        <Reveal variant="fade" className="container">
          <h2 id="galeria-title" className={styles.galleryTitle}>
            {p.galleryTitle}
          </h2>
        </Reveal>
        <ObrasGrid
          obras={obras}
          locale={locale}
          t={t.obras}
          a11yFilter={t.a11y.filter}
          whatsappObraMessage={t.whatsapp.obra}
          descriptions={descriptions}
        />
      </section>

      {/* Cómo encargar */}
      <section id="encargar" className={`section ${styles.alt}`} aria-labelledby="encargar-title">
        <div className="container">
          <SectionHead title={t.encargar.title} id="encargar-title">
            <p className="lead">{t.encargar.intro}</p>
          </SectionHead>
          <Pasos t={t.encargar} whatsappMessage={t.whatsapp.arte} />
        </div>
      </section>

      {/* De la idea al lienzo: la secuencia del proceso, debajo de Cómo encargar */}
      <Proceso t={t.proceso} locale={locale} />

      {/* Espacios reales: obras instaladas en casas */}
      <section id="espacios" className="section" aria-labelledby="espacios-title">
        <div className="container">
          <SectionHead title={t.espacios.title} id="espacios-title" />
          <Espacios locale={locale} t={t.espacios} tipo="obra" />
        </div>
      </section>

      {/* Envíos */}
      <section id="envios" className="section" aria-labelledby="envios-title">
        <div className="container">
          <SectionHead title={t.envios.title} id="envios-title" />
          <InfoList items={t.envios.items} note={t.envios.note || undefined} />
        </div>
      </section>

      {/* Preguntas frecuentes (mismo texto que el schema FAQPage) */}
      <section id="preguntas" className="section" aria-labelledby="faq-title">
        <div className="container">
          <SectionHead title={p.faq.title} id="faq-title" />
          <Faq items={p.faq.items} />
        </div>
      </section>

      <JsonLd
        data={[
          webPage(locale, "/obras", p.meta, { type: "CollectionPage", image: site.og.obras, about: `${site.url}/obras#servicio` }),
          breadcrumb(locale, t.a11y.home, [{ name: t.nav.obras, path: "/obras" }]),
          obrasList(locale, t, obras),
          faqPage(locale, "/obras", p.faq.items),
        ]}
      />

      {/* Contacto de obras: "Contacto" del menú baja acá */}
      <section id="contacto" className={`section ${styles.contact}`} aria-labelledby="contacto-title">
        <div className="container">
          <Contacto
            title={t.contacto.obrasSection.title}
            text={t.contacto.obrasSection.text}
            buttons={[{ label: t.contacto.arte, message: t.whatsapp.arte, service: "arte" }]}
            numberService="arte"
            numberMessage={t.whatsapp.arte}
            source="obras-contacto"
            labels={t.contacto}
            location={t.contacto.obrasSection.location}
            titleId="contacto-title"
          />
        </div>
      </section>

      {/* Para profesionales */}
      <section className={`section ${styles.band}`}>
        <div className={`container ${styles.bandInner}`}>
          <p className="serif">{p.profesionales}</p>
          <Link href={localePath(locale, "/profesionales")} className="label ulink">
            {p.profesionalesLink} →
          </Link>
        </div>
      </section>
    </main>
  );
}
