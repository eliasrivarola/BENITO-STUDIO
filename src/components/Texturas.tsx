import type { Dictionary } from "@/i18n/dictionaries/es";
import Reveal from "./Reveal";
import WhatsAppLink from "./WhatsAppLink";
import styles from "./Texturas.module.css";

type Props = { t: Dictionary["gancho"]; whatsappMessage: string };

/**
 * Sección después del hero: la pregunta-gancho en el tono de los reels,
 * una línea corta y el botón a WhatsApp. Fondo liso y entrada suave
 * (fundido + leve subida).
 */
export default function Texturas({ t, whatsappMessage }: Props) {
  return (
    <section className={styles.section} aria-labelledby="gancho-title">
      <Reveal variant="fade" className={`container ${styles.inner}`}>
        <h2 id="gancho-title" className={`serif ${styles.title}`}>
          {t.quote}
        </h2>
        <p className={styles.text}>{t.text}</p>
        <WhatsAppLink message={whatsappMessage} service="arte" source="gancho" className="btn">
          {t.cta}
        </WhatsAppLink>
      </Reveal>
    </section>
  );
}
