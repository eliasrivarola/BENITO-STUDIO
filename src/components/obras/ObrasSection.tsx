"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Obra } from "@/data/obras";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { MQ, ScrollTrigger, gsap } from "@/lib/gsap";
import ObraModal from "./ObraModal";
import ObrasFlat from "./ObrasFlat";
import styles from "./ObrasSection.module.css";

// Three.js solo se descarga en desktop, cuando hace falta
const ObrasCarousel3D = dynamic(() => import("./ObrasCarousel3D"), { ssr: false });

type Props = {
  obras: Obra[];
  locale: Locale;
  t: Dictionary["obras"];
  whatsappObraMessage: string;
  /** Botón "Ver todas las obras" */
  allHref: string;
  allLabel: string;
};

/** Píxeles de arrastre para girar una obra */
const PX_PER_OBRA = 220;

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Calesita de obras de la home.
 * - Desktop: calesita 3D (ref. Sybiosme). La sección queda fijada un tramo
 *   corto (~2 pantallas en total) y gira con el scroll; también se puede
 *   girar arrastrando o con las flechas, y al soltar se acomoda en una obra.
 * - Celular o reduced-motion: carrusel plano con Embla (arrastre táctil).
 * - Botón "Ver todas las obras" hacia /obras. Vista ampliada al hacer clic.
 */
export default function ObrasSection({ obras, locale, t, whatsappObraMessage, allHref, allLabel }: Props) {
  const [mode, setMode] = useState<"flat" | "3d">("flat");
  const [selected, setSelected] = useState<number | null>(null);
  const [origin, setOrigin] = useState<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [grabbing, setGrabbing] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const offset = useRef(0);
  const dragged = useRef(false);
  const drag = useRef<{ x: number; start: number } | null>(null);

  const n = obras.length;
  const scrollTurns = n - 1; // el scroll completo de la sección recorre todas las obras

  // Elegir modo según pantalla y preferencias
  useEffect(() => {
    const mq = window.matchMedia(MQ.desktop);
    const pick = () => setMode(mq.matches && supportsWebGL() ? "3d" : "flat");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  // 3D: el scroll de la sección fijada controla el giro
  useEffect(() => {
    if (mode !== "3d" || !stage.current) return;
    const st = ScrollTrigger.create({
      trigger: stage.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => (progress.current = self.progress),
    });
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(stage.current);
    ScrollTrigger.refresh();
    return () => {
      st.kill();
      io.disconnect();
    };
  }, [mode]);

  /** Lleva el giro a la obra entera más cercana (o a `target`), con una animación suave. */
  const snapTo = (target?: number) => {
    const base = progress.current * scrollTurns;
    const goal = target ?? Math.round(base + offset.current);
    gsap.to(offset, { current: goal - base, duration: 0.6, ease: "power3.out" });
  };

  const step = (dir: 1 | -1) => {
    const base = progress.current * scrollTurns;
    snapTo(Math.round(base + offset.current) + dir);
  };

  // Arrastre con mouse o dedo
  const onPointerDown = (e: React.PointerEvent) => {
    gsap.killTweensOf(offset);
    drag.current = { x: e.clientX, start: offset.current };
    dragged.current = false;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 6) {
      dragged.current = true;
      setGrabbing(true);
    }
    offset.current = drag.current.start - dx / PX_PER_OBRA;
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    setGrabbing(false);
    if (dragged.current) snapTo();
    // el clic que sigue al arrastre se ignora; después se vuelve a habilitar
    setTimeout(() => (dragged.current = false), 0);
  };

  const open = (i: number, from: HTMLElement | null = null) => {
    setOrigin(from);
    setSelected(i);
  };

  const current = obras[active] ?? obras[0];

  return (
    <>
      {mode === "3d" ? (
        <div ref={stage} className={styles.stage}>
          <div
            className={`${styles.sticky} ${grabbing ? styles.grabbing : ""}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <p className={`serif ${styles.backdrop}`} aria-hidden>
              {t.backdrop}
            </p>
            <ObrasCarousel3D
              obras={obras}
              progress={progress}
              offset={offset}
              dragged={dragged}
              scrollTurns={scrollTurns}
              active={inView}
              onActive={setActive}
              onSelect={(i) => open(i)}
            />

            <div className={styles.ui} onPointerDown={(e) => e.stopPropagation()}>
              <div className={styles.current}>
                <button className={`serif ${styles.currentTitle}`} onClick={() => open(active)}>
                  {current?.titulo}
                </button>
                <span className="label muted">{current && t.categories[current.categoria]}</span>
              </div>
              {/* centro: queda libre del botón y la tarjeta flotante de WhatsApp (abajo a la derecha) */}
              <div className={styles.controls}>
                <p className={`label muted ${styles.hint}`}>{t.dragHint}</p>
                <div className={styles.arrows}>
                  <button onClick={() => step(-1)} aria-label={t.prev}>
                    ←
                  </button>
                  <Link href={allHref} className="btn">
                    {allLabel} →
                  </Link>
                  <button onClick={() => step(1)} aria-label={t.next}>
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <ObrasFlat obras={obras} locale={locale} t={t} onSelect={open} />
          <div className={`container ${styles.allFlat}`}>
            <Link href={allHref} className="btn">
              {allLabel} →
            </Link>
          </div>
        </>
      )}

      <ObraModal
        obras={obras}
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
