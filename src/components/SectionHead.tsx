import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { rich } from "./Rich";
import SplitReveal from "./SplitReveal";
import styles from "./SectionHead.module.css";

type Props = {
  /** Admite *itálica*: "Obras *a medida*" */
  title: string;
  id?: string;
  children?: ReactNode;
  align?: "left" | "split";
  /**
   * "chars": el título es la animación protagonista (letra por letra).
   * "fade": la sección ya tiene otra protagonista; el título solo aparece.
   */
  reveal?: "chars" | "fade";
  as?: "h1" | "h2";
};

/** Encabezado de sección: solo el título (sin pretítulo ni numeración). */
export default function SectionHead({ title, id, children, align = "split", reveal = "fade", as = "h2" }: Props) {
  const Tag = as;
  return (
    <header className={`${styles.head} ${align === "left" ? styles.left : ""}`}>
      {reveal === "chars" ? (
        <SplitReveal as={Tag} className={`h2 ${styles.title}`} id={id}>
          {rich(title)}
        </SplitReveal>
      ) : (
        <Reveal variant="fade" className={styles.title}>
          <Tag className="h2" id={id}>
            {rich(title)}
          </Tag>
        </Reveal>
      )}
      {children && <div className={styles.aside}>{children}</div>}
    </header>
  );
}
