"use client";

import type Lenis from "lenis";

/** Referencia global a la instancia de Lenis (null si está desactivado). */
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function getLenis() {
  return instance;
}

/** Bloquea / libera el scroll (modales, menú, intro). */
export function lockScroll(locked: boolean) {
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
  document.documentElement.classList.toggle("scroll-locked", locked);
}

/** Alto del menú fijo (para que no tape el comienzo de una sección al saltar a ella). */
export function headerOffset() {
  const h = getComputedStyle(document.documentElement).getPropertyValue("--header-h");
  return parseFloat(h) || 72;
}

export function scrollToTarget(target: string | HTMLElement | number) {
  document.documentElement.classList.remove("scroll-locked");
  if (instance) {
    instance.start();
    // en secciones, deja lugar al menú fijo de arriba
    instance.scrollTo(target, { duration: 1.4, force: true, offset: typeof target === "number" ? 0 : -headerOffset() });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}
