"use client";

import Image from "next/image";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { categorias, type Categoria, type Obra } from "@/data/obras";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import ObraModal from "./ObraModal";
import styles from "./ObrasGrid.module.css";

type Props = {
  obras: Obra[];
  locale: Locale;
  t: Dictionary["obras"];
  a11yFilter: string;
  whatsappObraMessage: string;
  /** Descripción breve de cada filtro (se muestra debajo de los botones) */
  descriptions: Record<string, string>;
};

type Filter = Categoria | "all";

/**
 * Grilla editorial de /obras: todas las obras, filtro por categoría y vista
 * ampliada al hacer clic. Al filtrar, las obras se reacomodan con Flip;
 * al hacer scroll aparecen con un fundido simple.
 */
export default function ObrasGrid({ obras, locale, t, a11yFilter, whatsappObraMessage, descriptions }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const [origin, setOrigin] = useState<HTMLElement | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);

  const cats = categorias.filter((c) => obras.some((o) => o.categoria === c));
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: obras.length };
    cats.forEach((k) => (c[k] = obras.filter((o) => o.categoria === k).length));
    return c;
  }, [obras, cats]);
  const list = useMemo(() => (filter === "all" ? obras : obras.filter((o) => o.categoria === filter)), [obras, filter]);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const changeFilter = (f: Filter) => {
    if (f === filter) return;
    if (grid.current && !reduced()) flipState.current = Flip.getState(grid.current.children);
    setFilter(f);
  };

  // Reacomodo animado después de filtrar
  useLayoutEffect(() => {
    const state = flipState.current;
    if (!state || !grid.current) return;
    flipState.current = null;
    Flip.from(state, {
      targets: grid.current.children,
      duration: 0.8,
      ease: "power3.inOut",
      absolute: true,
      // las que entran solo aparecen (sin desplazarse: Flip ya maneja su posición)
      onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.25 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }),
      onComplete: () => {
        if (grid.current) gsap.set(grid.current.children, { clearProps: "transform,opacity" });
        ScrollTrigger.refresh();
      },
    });
  }, [list]);

  // Entrada: fundido simple al aparecer en pantalla
  useGSAP(
    () => {
      if (reduced()) return;
      gsap.utils.toArray<HTMLElement>(`.${styles.card}`).forEach((card) => {
        gsap.from(card, { opacity: 0, y: 30, duration: 1, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 92%", once: true } });
      });
    },
    { scope: grid },
  );

  return (
    <>
      {cats.length > 1 && (
        <div className={`container ${styles.filterBar}`}>
        <div className={styles.filters} role="group" aria-label={a11yFilter}>
          {(["all", ...cats] as Filter[]).map((f) => (
            <button
              key={f}
              className={`label ${styles.filter} ${filter === f ? styles.filterOn : ""}`}
              aria-pressed={filter === f}
              onClick={() => changeFilter(f)}
            >
              {f === "all" ? t.all : t.categories[f]}
            </button>
          ))}
        </div>
        {/* descripción de la categoría elegida */}
        <p key={filter} className={styles.description} aria-live="polite">
          {descriptions[filter]}
        </p>
        </div>
      )}

      <ul ref={grid} className={`container ${styles.grid}`}>
        {list.map((o, i) => {
          const foto = o.fotos[0];
          return (
            <li key={o.slug} className={styles.card} data-flip-id={o.slug}>
              <button
                className={styles.cardBtn}
                onClick={(e) => {
                  setOrigin(e.currentTarget.querySelector<HTMLElement>("[data-flip-origin]"));
                  setSelected(i);
                }}
                aria-label={`${t.view}: ${o.titulo}`}
              >
                <div className={styles.frame} data-flip-origin>
                  <Image src={foto.src} alt={foto.alt[locale]} fill sizes="(max-width: 900px) 50vw, 32vw" quality={75} />
                  <span className={`label ${styles.view}`}>{t.view}</span>
                </div>
                <div className={styles.caption}>
                  <span className={`serif ${styles.title}`}>{o.titulo}</span>
                  <span className={`label muted ${styles.meta}`}>{t.categories[o.categoria]}</span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <ObraModal
        obras={list}
        index={selected}
        origin={origin}
        onClose={() => {
          setSelected(null);
          setOrigin(null);
        }}
        onNavigate={(i) => {
          setOrigin(null);
          setSelected(i);
        }}
        locale={locale}
        t={t}
        whatsappObraMessage={whatsappObraMessage}
      />
    </>
  );
}
