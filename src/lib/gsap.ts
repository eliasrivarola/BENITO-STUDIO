"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, useGSAP);
  /** Curvas de la marca: suaves, sin rebotes. */
  CustomEase.create("benito", "0.65, 0, 0.15, 1"); // entradas/salidas (cortinas, máscaras)
  CustomEase.create("benito.out", "0.16, 1, 0.3, 1"); // apariciones
  gsap.defaults({ ease: "benito.out", duration: 1.1 });
}

/**
 * Condiciones compartidas para gsap.matchMedia():
 * - desktop: efectos completos
 * - mobile: versiones livianas
 * - reduced: sin animación (prefers-reduced-motion)
 */
export const MQ = {
  desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 899.98px) and (prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export type MQConditions = { desktop?: boolean; mobile?: boolean; reduced?: boolean };

/** Evento que dispara la intro al terminar (o de inmediato si no se muestra). */
export const INTRO_DONE = "benito:intro-done";

export function isIntroDone() {
  return typeof window !== "undefined" && document.documentElement.dataset.intro !== "playing";
}

/** Ejecuta `fn` cuando la intro terminó (o ya, si no hay intro). */
export function onIntroDone(fn: () => void) {
  if (isIntroDone()) {
    fn();
    return () => {};
  }
  window.addEventListener(INTRO_DONE, fn, { once: true });
  return () => window.removeEventListener(INTRO_DONE, fn);
}

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
