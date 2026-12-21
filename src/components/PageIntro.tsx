import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { rich } from "./Rich";
import SplitReveal from "./SplitReveal";
import styles from "./PageIntro.module.css";

type Props = {
  title: string;
  intro: string;
  children?: ReactNode;
  /** Imagen(es) a la derecha del texto (en celular, debajo) */
  media?: ReactNode;
};

/**
 * Encabezado de las páginas internas (/obras, /interiorismo, /estudio, /profesionales).
 * Animación protagonista: título letra por letra; el resto, fundido simple
 * (las imágenes de `media` se descubren con máscara recta).
 */
export default function PageIntro({ title, intro, children, media }: Props) {
  return (
    <header className={`container ${styles.intro} ${media ? styles.withMedia : ""}`}>
      <div className={styles.text}>
        <SplitReveal as="h1" className={`h2 ${styles.title}`} scroll={false}>
          {rich(title)}
        </SplitReveal>
        <Reveal variant="fade" delay={0.2} className={styles.body}>
          <p className="lead">{intro}</p>
          {children}
        </Reveal>
      </div>
      {media && <div className={styles.media}>{media}</div>}
    </header>
  );
}
