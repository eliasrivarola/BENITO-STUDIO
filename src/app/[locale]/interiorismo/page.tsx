import type { Metadata } from "next";
import Image from "next/image";
import Contacto from "@/components/Contacto";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { IntroPhoto } from "@/components/IntroMedia";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import { rich } from "@/components/Rich";
import SectionHead from "@/components/SectionHead";
import StepsList from "@/components/StepsList";
import WhatsAppLink from "@/components/WhatsAppLink";
import { site } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/meta";
import { breadcrumb, faqPage, webPage } from "@/lib/schema";
import styles from "../inner.module.css";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = getDictionary(locale).interiorismoPage.meta;
  return pageMetadata(locale, "/interiorismo", meta, { image: { url: site.og.interiorismo, alt: meta.title } });
}

/**
 * /interiorismo — página de destino de la pauta de interiorismo:
 * presentación → para quién es → cómo funciona (pasos) → qué incluye →
 * proyectos (fotos de proyectos del estudio) → valor + WhatsApp.
 */
export default async function InteriorismoPage({ params }: Params) {
  const { locale: l } = await params;
  const locale = (isLocale(l) ? l : "es") as Locale;
  const t = getDictionary(locale);
  const p = t.interiorismoPage;

  return (
    <main id="main">
      <PageIntro
       
        title={p.title}
        intro={p.intro}
        media={<IntroPhoto src={site.interiorismo.hero} alt={p.heroAlt} badge={p.como.modalidad} />}
      >
        <WhatsAppLink message={t.whatsapp.interiorismo} service="interiorismo" source="interiorismo-intro" className="btn">
          {p.cta}
        </WhatsAppLink>
      </PageIntro>

      {/* Para quién es */}
      <section className={`section ${styles.alt}`} aria-label={p.paraQuien.label}>
        <div className={`container ${styles.split}`}>
          <Reveal className={styles.splitImage}>
            <div className={styles.fill}>
              <Image src={site.interiorismo.paraQuien} alt={p.paraQuien.imageAlt} fill sizes="(max-width: 900px) 100vw, 45vw" quality={80} />
            </div>
          </Reveal>
          <Reveal variant="fade" className={styles.splitText}>
            <p className={`serif ${styles.statement}`}>{rich(p.paraQuien.text)}</p>
          </Reveal>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section" aria-labelledby="como-title">
        <div className="container">
          <SectionHead title={p.como.title} id="como-title">
            <p className={`label ${styles.badge}`}>{p.como.modalidad}</p>
          </SectionHead>
          <StepsList steps={p.como.steps} images={site.interiorismo.pasos} />
        </div>
      </section>

      {/* Qué incluye */}
      <section className={`section ${styles.alt}`} aria-labelledby="incluye-title">
        <div className="container">
          <SectionHead title={p.incluye.title} id="incluye-title" />
          <Reveal variant="fade">
            <ol className={styles.includes}>
              {p.incluye.items.map((item) => (
                <li key={item}>
                  <span className="serif">{item}</span>
                </li>
              ))}
            </ol>
            <p className={`serif ${styles.seal}`}>{p.seal}</p>
          </Reveal>
        </div>
      </section>

      {/* Proyectos */}
      <section className="section" aria-labelledby="proyectos-title">
        <div className="container">
          <SectionHead title={p.projectsTitle} id="proyectos-title" />
          <Reveal variant="fade">
            <ul className={styles.projects}>
              {site.interiorismo.proyectos.map((pr) => (
                <li key={pr.src} className={styles.project}>
                  <div className={styles.projectImg}>
                    <Image src={pr.src} alt={pr.alt[locale]} fill sizes="(max-width: 900px) 100vw, 30vw" quality={80} />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Preguntas frecuentes (mismo texto que el schema FAQPage) */}
      <section id="preguntas" className={`section ${styles.alt}`} aria-labelledby="faq-title">
        <div className="container">
          <SectionHead title={p.faq.title} id="faq-title" />
          <Faq items={p.faq.items} />
        </div>
      </section>

      <JsonLd
        data={[
          webPage(locale, "/interiorismo", p.meta, { image: site.og.interiorismo, about: `${site.url}/interiorismo#servicio` }),
          breadcrumb(locale, t.a11y.home, [{ name: t.nav.interiorismo, path: "/interiorismo" }]),
          faqPage(locale, "/interiorismo", p.faq.items),
        ]}
      />

      {/* Valor + contacto de interiorismo: "Contacto" del menú baja acá */}
      <section id="contacto" className={`section ${styles.contact}`} aria-labelledby="contacto-title">
        <div className="container">
          <Contacto
            title={t.contacto.interiorismoSection.title}
            text={t.contacto.interiorismoSection.text}
            note={`${p.valor.label}: ${p.valor.text}`}
            buttons={[{ label: p.cta, message: t.whatsapp.interiorismo, service: "interiorismo" }]}
            numberService="interiorismo"
            numberMessage={t.whatsapp.interiorismo}
            source="interiorismo-contacto"
            labels={t.contacto}
            location={t.contacto.interiorismoSection.location}
            titleId="contacto-title"
          />
        </div>
      </section>
    </main>
  );
}
