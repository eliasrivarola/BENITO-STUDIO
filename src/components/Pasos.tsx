import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/es";
import StepsList from "./StepsList";
import WhatsAppLink from "./WhatsAppLink";
import styles from "./Pasos.module.css";

type Props = { t: Dictionary["encargar"]; whatsappMessage: string };

/**
 * Cómo encargar: 5 pasos con imágenes rectangulares,
 * forma de pago y botón a WhatsApp (el precio de referencia va solo en las preguntas frecuentes).
 */
export default function Pasos({ t, whatsappMessage }: Props) {
  return (
    <div className={styles.wrap}>
      <StepsList steps={t.steps} images={site.pasos} />

      <div className={styles.footer}>
        <div className={styles.notes}>
          <p>{t.payment}</p>
        </div>
        <WhatsAppLink message={whatsappMessage} service="arte" source="como-encargar" className="btn">
          {t.cta}
        </WhatsAppLink>
      </div>
    </div>
  );
}
