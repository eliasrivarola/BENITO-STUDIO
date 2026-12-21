"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { formatMedidas, type Obra } from "@/data/obras";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import styles from "./ObrasFlat.module.css";

type Props = {
  obras: Obra[];
  locale: Locale;
  t: Dictionary["obras"];
  onSelect: (i: number, origin: HTMLElement | null) => void;
};

/**
 * Carrusel plano con Embla: celular, tablets y prefers-reduced-motion.
 * Arrastre táctil, contador 03 / 11 y barra de progreso.
 */
export default function ObrasFlat({ obras, locale, t, onSelect }: Props) {
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", skipSnaps: false });
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    if (!embla) return;
    setIndex(embla.selectedScrollSnap());
    setProgress(Math.max(0, Math.min(1, embla.scrollProgress())));
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    update();
    embla.on("select", update).on("scroll", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("scroll", update).off("reInit", update);
    };
  }, [embla, update]);

  // Las obras cambian al filtrar: vuelve al inicio
  useEffect(() => {
    embla?.reInit();
    embla?.scrollTo(0, true);
  }, [embla, obras]);

  const snaps = embla?.scrollSnapList().length ?? obras.length;

  return (
    <div className={styles.wrap}>
      <div className={`container ${styles.top}`}>
        <span />
        <div className={styles.arrows}>
          <button onClick={() => embla?.scrollPrev()} aria-label={t.prev} disabled={index === 0}>
            ←
          </button>
          <button onClick={() => embla?.scrollNext()} aria-label={t.next} disabled={index >= snaps - 1}>
            →
          </button>
        </div>
      </div>

      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.track}>
          {obras.map((o, i) => {
            const foto = o.fotos[0];
            return (
              <article key={o.slug} className={styles.card} style={{ ["--ratio" as string]: foto.ratio }}>
                <button
                  className={styles.cardBtn}
                  onClick={(e) => {
                    onSelect(i, e.currentTarget.querySelector("[data-flip-origin]"));
                  }}
                  aria-label={`${t.view}: ${o.titulo}`}
                >
                  <div className={styles.frame} data-flip-origin>
                    <Image src={foto.src} alt={foto.alt[locale]} fill sizes="(max-width: 900px) 80vw, 40vw" quality={80} draggable={false} />
                  </div>
                  <div className={styles.caption}>
                    <h3 className="serif">{o.titulo}</h3>
                    <p className="label muted">
                      {t.categories[o.categoria]}
                      {o.medidas ? ` · ${formatMedidas(o.medidas, locale)}` : ""}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <div className="container">
        <div className={styles.progress} aria-hidden>
          <span style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
        </div>
      </div>
    </div>
  );
}
