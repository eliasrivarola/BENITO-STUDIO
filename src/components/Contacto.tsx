import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/es";
import type { Servicio } from "@/lib/analytics";
import Reveal from "./Reveal";
import { rich } from "./Rich";
import SplitReveal from "./SplitReveal";
import WhatsAppLink from "./WhatsAppLink";
import styles from "./Contacto.module.css";

type Boton = { label: string; message: string; service: Servicio };

type Props = {
  /** Admite *itálica* */
  title: string;
  text: string;
  /** Línea destacada opcional antes de los botones (ej. el valor en Interiorismo) */
  note?: string;
  /** Un botón por servicio (nunca mezclar servicios en un mismo botón) */
  buttons: Boton[];
  /** Servicio del número de WhatsApp de la lista de canales */
  numberService: Servicio;
  numberMessage: string;
  /** Sección desde donde se hace clic (para el píxel) */
  source: string;
  labels: Pick<Dictionary["contacto"], "instagram" | "email" | "whatsappLabel">;
  location: string;
  titleId: string;
};

/**
 * Bloque de contacto (home y páginas internas): título letra por letra
 * (animación protagonista), texto, botón(es) de WhatsApp y canales.
 */
export default function Contacto({ title, text, note, buttons, numberService, numberMessage, source, labels, location, titleId }: Props) {
  return (
    <div className={styles.wrap}>
      <SplitReveal as="h2" className={`serif ${styles.title}`} id={titleId}>
        {rich(title)}
      </SplitReveal>

      <Reveal variant="fade" className={styles.body}>
        <p className={`lead ${styles.text}`}>{text}</p>
        {note && <p className={`serif ${styles.note}`}>{note}</p>}

        <div className={styles.ctas}>
          {buttons.map((b, i) => (
            <WhatsAppLink
              key={b.service}
              message={b.message}
              service={b.service}
              source={source}
              className={`btn ${i > 0 ? `btn--light ${styles.ctaAlt}` : ""} ${styles.cta}`}
            >
              {b.label}
            </WhatsAppLink>
          ))}
        </div>

        <ul className={styles.channels}>
          <li>
            <span className="label muted">{labels.instagram}</span>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="serif ulink">
              {site.instagram.handle}
            </a>
          </li>
          <li>
            <span className="label muted">{labels.email}</span>
            <a href={`mailto:${site.email}`} className="serif ulink">
              {site.email}
            </a>
          </li>
          <li>
            <span className="label muted">{labels.whatsappLabel}</span>
            <WhatsAppLink message={numberMessage} service={numberService} source={`${source}-numero`} className="serif ulink" icon={false}>
              {site.whatsappDisplay}
            </WhatsAppLink>
          </li>
        </ul>
        <p className={`label muted ${styles.location}`}>{location}</p>
      </Reveal>
    </div>
  );
}
