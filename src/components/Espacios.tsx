import Image from "next/image";
import { espacios } from "@/data/espacios";
import { getObra } from "@/data/obras";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import Reveal from "./Reveal";
import styles from "./Espacios.module.css";

/** tipo: muestra solo ese tipo de espacio (y no hace falta la etiqueta) */
type Props = { locale: Locale; t: Dictionary["espacios"]; tipo?: "obra" | "interiorismo" };

/**
 * Espacios reales: obras instaladas y proyectos de interiorismo, en collage,
 * con una etiqueta chica que indica cuál es cuál. Animación protagonista:
 * las fotos se descubren con una máscara recta.
 */
export default function Espacios({ locale, t, tipo }: Props) {
  // solo espacios con foto: nada de lugares reservados en el sitio publicado
  const items = (tipo ? espacios.filter((e) => e.tipo === tipo) : espacios).filter((e) => e.src);
  return (
    <div className={styles.collage}>
      {items.map((e, i) => {
        const obra = e.obra ? getObra(e.obra) : undefined;
        return (
          <figure key={(e.src ?? "pendiente") + i} className={`${styles.item} ${styles[`i${i % 4}`]}`}>
            {e.src ? (
              <Reveal className={styles.frame} style={{ aspectRatio: e.ratio }}>
                <div className={styles.inner}>
                  <Image src={e.src} alt={e.alt?.[locale] ?? ""} fill sizes="(max-width: 900px) 90vw, 45vw" quality={80} />
                </div>
              </Reveal>
            ) : (
              <div className={`${styles.frame} ${styles.pending}`} style={{ aspectRatio: e.ratio }}>
                <span className="label muted">{t.projectPending}</span>
              </div>
            )}
            {!tipo && <span className={`label ${styles.tag}`}>{t.tags[e.tipo]}</span>}
            {(e.label || obra) && <span className={`label ${styles.vertical}`}>{e.label?.[locale] ?? obra?.titulo}</span>}
            {(obra || e.lugar || e.testimonio) && (
              <figcaption className={styles.caption}>
                <span className="label muted">{[obra?.titulo, e.lugar].filter(Boolean).join(" — ")}</span>
                {e.testimonio && (
                  <blockquote className={`serif ${styles.quote}`}>
                    “{e.testimonio[locale]}”
                    {e.cliente && <footer className="label">{e.cliente}</footer>}
                  </blockquote>
                )}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
