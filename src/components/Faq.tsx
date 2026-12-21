import Reveal from "./Reveal";
import styles from "./Faq.module.css";

type Props = { items: readonly { q: string; a: string }[] };

/**
 * Preguntas frecuentes con <details>/<summary> nativos: se abren y cierran sin
 * JavaScript y el texto completo queda en el HTML (lo leen buscadores e IA).
 * El mismo contenido va en el schema FAQPage de la página.
 */
export default function Faq({ items }: Props) {
  return (
    <Reveal variant="fade">
      <div className={styles.list}>
        {items.map((it, i) => (
          <details key={it.q} className={styles.item} open={i === 0}>
            <summary className={styles.q}>
              <h3 className={`serif ${styles.title}`}>{it.q}</h3>
              <span className={styles.icon} aria-hidden />
            </summary>
            <p className={styles.a}>{it.a}</p>
          </details>
        ))}
      </div>
    </Reveal>
  );
}
