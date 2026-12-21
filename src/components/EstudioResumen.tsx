import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/es";
import FillParagraph from "./FillParagraph";
import Reveal from "./Reveal";
import styles from "./Estudio.module.css";

type Props = { manifesto: string; t: Dictionary["estudioHome"]; href: string };

/**
 * Estudio en la home: párrafo que se rellena con el scroll (animación
 * protagonista), una línea sobre Josefina y link a /estudio.
 */
export default function EstudioResumen({ manifesto, t, href }: Props) {
  return (
    <>
      <FillParagraph text={manifesto} className={`serif ${styles.manifesto}`} />
      <Reveal variant="fade" className={styles.resumen}>
        <p className="label">{t.line}</p>
        <Link href={href} className="label ulink">
          {t.link} →
        </Link>
      </Reveal>
    </>
  );
}
