"use client";

import { useId, useRef } from "react";
import { gsap, INTRO_DONE, useGSAP } from "@/lib/gsap";
import { INTRO_SESSION_KEY } from "@/lib/intro";
import { lockScroll } from "@/lib/lenis";
import { LOGO_PATH, LOGO_VIEWBOX } from "./logo-path";
import styles from "./IntroMarca.module.css";

const NAME = "benito estudio";

/**
 * Trazos que "dibujan" el símbolo: se usan como máscara sobre el logo real
 * (vectorizado), así el resultado final es exactamente el logo.
 * Coordenadas en el viewBox del logo (1002 × 470). Orden: parantes,
 * horizontales y la curva de la B.
 */
const STROKES = [
  "M 56 0 V 470",
  "M 950 0 V 470",
  "M 0 46 H 1002",
  "M 56 125 H 950",
  "M 0 420 H 1002",
  "M 56 125 C 240 125, 395 105, 390 72 C 386 44, 345 40, 330 46",
  "M 56 125 C 400 140, 650 225, 648 307 C 646 385, 520 418, 300 420",
];

type Props = {
  /** Vista previa: no usa sessionStorage ni bloquea el scroll; se repite al cambiar `playKey`. */
  preview?: boolean;
  playKey?: number;
};

/**
 * Intro con el logo nuevo (ref. Gray Sunderland adaptada), ~1,5 s:
 * 1. Línea de carga con contador 0–100.
 * 2. El símbolo se dibuja trazo por trazo y aparece "benito estudio" debajo.
 * 3. La cortina sube y deja ver el hero.
 */
export default function IntroMarca({ preview = false, playKey = 0 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const maskId = useId().replace(/:/g, "");

  useGSAP(
    () => {
      const html = document.documentElement;
      if (!preview && html.dataset.intro !== "playing") return;

      if (!preview) {
        lockScroll(true);
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        } catch {}
      }

      const strokes = gsap.utils.toArray<SVGPathElement>(`.${styles.stroke}`, root.current);
      const count = { v: 0 };
      gsap.set(root.current, { yPercent: 0, autoAlpha: 1 });
      gsap.set(strokes, { strokeDashoffset: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          if (!preview) {
            html.dataset.intro = "done";
            lockScroll(false);
          }
        },
      });

      tl.fromTo(`.${styles.line}`, { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.inOut" }, 0)
        .to(
          count,
          {
            v: 100,
            duration: 0.5,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, "0");
            },
          },
          0,
        )
        .to([`.${styles.line}`, counter.current], { autoAlpha: 0, duration: 0.25 }, 0.5)
        // el símbolo se dibuja: parantes, horizontales y la B
        .to(strokes.slice(0, 2), { strokeDashoffset: 0, duration: 0.35, ease: "power2.inOut" }, 0.4)
        .to(strokes.slice(2, 5), { strokeDashoffset: 0, duration: 0.35, stagger: 0.05, ease: "power2.inOut" }, 0.55)
        .to(strokes.slice(5), { strokeDashoffset: 0, duration: 0.4, stagger: 0.05, ease: "power2.inOut" }, 0.7)
        .from(`.${styles.char}`, { yPercent: 115, duration: 0.5, stagger: 0.015, ease: "benito.out" }, 0.7)
        .add(() => !preview && window.dispatchEvent(new Event(INTRO_DONE)), 1.15)
        .to(root.current, { yPercent: -100, duration: 0.4, ease: "benito" }, 1.1);

      if (preview) tl.set(root.current, { yPercent: 0 }, "+=0.6");

      return () => {
        tl.kill();
        if (!preview) lockScroll(false);
      };
    },
    { scope: root, dependencies: [playKey], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={`${styles.intro} ${preview ? styles.preview : ""}`} aria-hidden>
      <div className={styles.bar}>
        <span ref={counter} className={styles.counter}>
          000
        </span>
        <div className={styles.line} />
      </div>

      <div className={styles.center}>
        <svg viewBox={LOGO_VIEWBOX} className={styles.mark}>
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              {STROKES.map((d, i) => (
                <path key={i} d={d} className={styles.stroke} pathLength={1} />
              ))}
            </mask>
          </defs>
          <path d={LOGO_PATH} fillRule="evenodd" fill="currentColor" mask={`url(#${maskId})`} />
        </svg>
        <p className={styles.name}>
          {NAME.split("").map((c, i) => (
            <span key={i} className={styles.maskChar}>
              <span className={styles.char}>{c === " " ? " " : c}</span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
