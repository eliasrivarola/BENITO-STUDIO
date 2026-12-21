"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, headerOffset, scrollToTarget, setLenis } from "@/lib/lenis";

/**
 * Lenis sincronizado con el ticker de GSAP para que ScrollTrigger
 * y el scroll suave vayan al mismo ritmo.
 * - Desactivado con prefers-reduced-motion.
 * - En pantallas táctiles Lenis no suaviza (scroll nativo, más liviano).
 * - Intercepta los links a anclas (#obras, /#obras) para desplazarse suave.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  // Al cambiar de página: arriba de todo, o directo a la sección si el link
  // tiene # (ej. /obras#contacto). Con #, espera a que la página nueva esté
  // armada y medida; si no, la sección todavía no existe y queda en el hero.
  useEffect(() => {
    const readHash = () => (location.hash ? decodeURIComponent(location.hash.slice(1)) : "");
    if (!readHash()) {
      getLenis()?.scrollTo(0, { immediate: true, force: true });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    // El # se vuelve a leer más tarde: en la navegación entre páginas la dirección
    // puede actualizarse después de este efecto.
    const timers = [250, 700].map((ms) =>
      setTimeout(() => {
        const id = readHash();
        const target = id ? document.getElementById(id) : null;
        if (!target) return;
        ScrollTrigger.refresh();
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(target, { immediate: true, force: true, offset: -headerOffset() });
        else target.scrollIntoView();
      }, ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
      setLenis(lenis);
      // La intro puede haber bloqueado el scroll antes de que Lenis exista
      if (document.documentElement.classList.contains("scroll-locked")) lenis.stop();
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || !a.hash || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);

    // Recalcula posiciones cuando terminan de cargar fuentes e imágenes
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });

    return () => {
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
