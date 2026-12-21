import Image from "next/image";
import Reveal from "./Reveal";
import styles from "./IntroMedia.module.css";

/**
 * Imágenes para el encabezado de las páginas internas.
 * Entran con máscara recta (sin inclinaciones ni curvas).
 */

/** Tres obras en fila, sin superponerse (hero de /obras). */
export function IntroCollage({ images }: { images: readonly { src: string; alt: string }[] }) {
  return (
    <div className={styles.collage}>
      {images.slice(0, 3).map((img, i) => (
        <Reveal key={img.src} className={`${styles.piece} ${styles[`p${i}`]}`} delay={0.15 + i * 0.12}>
          <div className={styles.fill}>
            <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="(max-width: 900px) 50vw, 25vw" quality={80} />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Una foto grande con una etiqueta (hero de /interiorismo). */
export function IntroPhoto({ src, alt, badge }: { src: string; alt: string; badge?: string }) {
  return (
    <Reveal className={styles.photo} delay={0.15}>
      <div className={styles.fill}>
        <Image src={src} alt={alt} fill priority sizes="(max-width: 900px) 100vw, 45vw" quality={80} />
      </div>
      {/* la etiqueta va dentro de la foto */}
      {badge && <span className={`label ${styles.badge}`}>{badge}</span>}
    </Reveal>
  );
}
