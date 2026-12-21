/**
 * Eventos del píxel de Meta. El píxel se instala en components/MetaPixel.tsx
 * y solo se carga si existe NEXT_PUBLIC_META_PIXEL_ID.
 *
 * Cada clic a WhatsApp dispara el evento estándar "Contact" con:
 * - content_category: el servicio ("arte", "interiorismo" o "profesionales")
 * - content_name: la sección desde donde se hizo clic ("hero", "contacto"…)
 * Así se puede medir, por servicio y por sección, si la web y la pauta funcionan.
 */
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export type Servicio = "arte" | "interiorismo" | "profesionales";

export function trackContact(servicio: Servicio, seccion: string) {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Contact", { content_category: servicio, content_name: seccion });
}
