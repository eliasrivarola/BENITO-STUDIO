import Image from "next/image";
import Reveal from "./Reveal";
import styles from "./Pasos.module.css";

type Props = {
  steps: readonly { title: string; text: string }[];
  /** Una imagen por paso */
  images: readonly string[];
  /** Etiqueta vertical opcional junto a la imagen de un paso (ej. "Montaje digital") */
  verticalLabel?: { index: number; text: string };
};

/**
 * Pasos numerados con imagen (Cómo encargar, Cómo funciona).
 * Animación protagonista: las imágenes se descubren con máscara recta.
 */
export default function StepsList({ steps, images, verticalLabel }: Props) {
  return (
    <ol className={styles.steps} style={{ ["--cols" as string]: steps.length }}>
      {steps.map((s, i) => (
        <li key={s.title} className={styles.step}>
          <Reveal className={styles.media} delay={i * 0.08}>
            <div className={styles.inner}>
              <Image src={images[i]} alt={s.title} fill sizes={`(max-width: 900px) 30vw, ${Math.round(90 / steps.length)}vw`} quality={75} />
            </div>
          </Reveal>
          {verticalLabel?.index === i && <span className={`label ${styles.vertical}`}>{verticalLabel.text}</span>}
          <div className={styles.text}>
            <span className={`label muted ${styles.num}`}>{String(i + 1).padStart(2, "0")}</span>
            <h3 className={`serif ${styles.title}`}>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
