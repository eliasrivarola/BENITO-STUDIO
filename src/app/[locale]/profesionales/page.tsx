import type { Metadata } from "next";
import InfoList from "@/components/InfoList";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { isLocale, type Locale } from "@/i18n/config";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/meta";
import { breadcrumb, webPage } from "@/lib/schema";
import { plain } from "@/components/Rich";
import styles from "../inner.module.css";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const meta = getDictionary(locale).profesionales.meta;
  return pageMetadata(locale, "/profesionales", meta, { image: { url: site.og.profesionales, alt: meta.title } });
}

/**
 * /profesionales — arquitectos, interioristas y locales de decoración.
 * Sin porcentajes ni descuentos: el enfoque es una alianza. No está en el menú
 * principal; se enlaza desde el footer y desde /obras.
 */
export default async function ProfesionalesPage({ params }: Params) {
  const { locale: l } = await params;
  const locale = (isLocale(l) ? l : "es") as Locale;
  const t = getDictionary(locale);
  const p = t.profesionales;

  return (
    <main id="main">
      <PageIntro title={p.title} intro={p.audiences.map((a) => a.title).join(" · ")}>
        <WhatsAppLink message={t.whatsapp.profesionales} service="profesionales" source="profesionales-intro" className="btn">
          {p.cta}
        </WhatsAppLink>
      </PageIntro>

      <section className={`section ${styles.alt}`}>
        <div className="container">
          <Reveal variant="fade">
            <p className={`serif ${styles.text}`}>{p.text}</p>
          </Reveal>
          <InfoList items={p.audiences} />
        </div>
      </section>

      {/* "Contacto" del menú baja acá */}
      <section id="contacto" className={`section ${styles.band}`}>
        <div className={`container ${styles.bandInner}`}>
          <h2 className="serif">{plain(p.title)}</h2>
          <WhatsAppLink message={t.whatsapp.profesionales} service="profesionales" source="profesionales-cierre" className="btn">
            {p.cta}
          </WhatsAppLink>
        </div>
      </section>
      <JsonLd
        data={[
          webPage(locale, "/profesionales", p.meta, { image: site.og.profesionales }),
          breadcrumb(locale, t.a11y.home, [{ name: t.nav.profesionales, path: "/profesionales" }]),
        ]}
      />
    </main>
  );
}
