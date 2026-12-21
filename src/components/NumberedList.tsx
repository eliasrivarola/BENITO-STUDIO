import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import styles from "./NumberedList.module.css";

export type NumberedItem = {
  title: string;
  text: string;
  thumbs: readonly string[];
  /** Si tiene link, la fila completa lleva a esa página */
  href?: string;
  cta?: string;
};

/**
 * Listado (ref. Flatline): "Arte a medida", "Interiorismo"… en serif grande
 * y gris, sin numeración. Al pasar el mouse la fila se oscurece, aparece la
 * frase y las miniaturas se deslizan. En celular, todo visible siempre.
 * Las filas entran con un fundido simple.
 */
export default function NumberedList({ items, label }: { items: NumberedItem[]; label?: string }) {
  return (
    <div>
      {label && <p className="label">{label}</p>}
      <ul className={styles.list}>
        {items.map((item, i) => {
          const content = (
            <>
              <span className={`serif ${styles.name}`}>{item.title}</span>
              <span className={styles.phrase}>
                {item.text}
                {item.cta && <span className={`label ${styles.cta}`}>{item.cta} →</span>}
              </span>
              <span className={styles.thumbs} aria-hidden>
                {item.thumbs.map((src, j) => (
                  <span key={src + j} className={styles.thumb} style={{ transitionDelay: `${j * 60}ms` }}>
                    <Image src={src} alt="" fill sizes="140px" quality={70} />
                  </span>
                ))}
              </span>
            </>
          );
          return (
            <li key={item.title}>
              <Reveal variant="fade" delay={i * 0.08}>
                {item.href ? (
                  <Link href={item.href} className={styles.row}>
                    {content}
                  </Link>
                ) : (
                  <div className={styles.row}>{content}</div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
