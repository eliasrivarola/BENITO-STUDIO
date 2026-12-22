import Contacto from "@/components/Contacto";
import EstudioResumen from "@/components/EstudioResumen";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Intro from "@/components/IntroMarca";
import NumberedList from "@/components/NumberedList";
import ObrasSection from "@/components/obras/ObrasSection";
import SectionHead from "@/components/SectionHead";
import Texturas from "@/components/Texturas";
import { obrasDestacadas } from "@/data/obras";
import { site } from "@/data/site";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { heroVideo, webPage } from "@/lib/schema";
import styles from "./page.module.css";

/**
 * Home — 6 secciones:
 * 1 Intro + Hero → 2 Carrusel de obras → 3 Dos caminos → 4 "¿Sentís que…?" →
 * 5 Estudio → 6 Contacto.
 * Proceso y Espacios reales van en /obras; los proyectos, en /interiorismo.
 * Una animación protagonista por sección; el resto, fundido simple.
 */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = (isLocale(l) ? l : "es") as Locale;
  const t = getDictionary(locale);

  const caminos = [
    { ...t.caminos.items[0], href: localePath(locale, "/obras"), thumbs: site.caminos.arte },
    { ...t.caminos.items[1], href: localePath(locale, "/interiorismo"), thumbs: site.caminos.interiorismo },
  ];

  return (
    <>
      <Intro />
      <main id="main">
        {/* 1 · Intro + Hero */}
        <Hero t={t.hero} whatsappMessage={t.whatsapp.arte} locale={locale} />

        {/* 2 · Carrusel de obras */}
        <section id="obras" className={styles.section} aria-labelledby="obras-title">
          <div className={`container ${styles.carouselHead}`}>
            <SectionHead title={t.carrusel.title} id="obras-title" />
          </div>
          <ObrasSection
            obras={obrasDestacadas()}
            locale={locale}
            t={t.obras}
            whatsappObraMessage={t.whatsapp.obra}
            allHref={localePath(locale, "/obras")}
            allLabel={t.carrusel.link}
          />
        </section>

        {/* 3 · Dos caminos */}
        <section className="section" aria-labelledby="caminos-title">
          <div className="container">
            <SectionHead title={t.caminos.title} id="caminos-title" reveal="chars" />
            <NumberedList items={caminos} />
          </div>
        </section>

        {/* 4 · ¿Sentís que…? */}
        <Texturas t={t.gancho} whatsappMessage={t.whatsapp.arte} />

        {/* 5 · Estudio */}
        <section id="estudio" className="section" aria-labelledby="estudio-title">
          <div className="container">
            <SectionHead title={t.estudioHome.title} id="estudio-title" align="left" />
            <EstudioResumen manifesto={t.estudio.manifesto} t={t.estudioHome} href={localePath(locale, "/estudio")} />
          </div>
        </section>

        {/* 6 · Contacto */}
        <section id="contacto" className={`section ${styles.contacto}`} aria-labelledby="contacto-title">
          <div className="container">
            <Contacto
              title={t.contacto.title}
              text={t.contacto.text}
              buttons={[
                { label: t.contacto.arte, message: t.whatsapp.arte, service: "arte" },
                { label: t.contacto.interiorismo, message: t.whatsapp.interiorismo, service: "interiorismo" },
              ]}
              numberService="arte"
              numberMessage={t.whatsapp.arte}
              source="contacto"
              labels={t.contacto}
              location={t.contacto.location}
              titleId="contacto-title"
            />
          </div>
        </section>
        <JsonLd
          data={[
            webPage(locale, "/", t.meta, {
              image: site.hero.videoPoster,
              extra: site.hero.video ? { video: { "@id": `${site.url}${locale === "es" ? "" : "/en"}#video` } } : {},
            }),
            heroVideo(locale, t),
          ].filter(Boolean)}
        />
      </main>

    </>
  );
}
