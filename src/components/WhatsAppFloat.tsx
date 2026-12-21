"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { INTRO_DONE } from "@/lib/gsap";
import WhatsAppLink, { WhatsAppIcon } from "./WhatsAppLink";
import styles from "./WhatsAppFloat.module.css";

type Props = { whatsapp: Dictionary["whatsapp"]; t: Dictionary["float"] };

/**
 * Contacto flotante en todas las páginas (ref. Flatline):
 * - Siempre: botón redondo de WhatsApp abajo a la derecha.
 * - Al bajar más allá de la primera pantalla (desktop): se abre una tarjeta
 *   "¿Pensamos una obra para tu espacio?". Se puede cerrar y queda el botón.
 * - En /interiorismo, botón y tarjeta consultan por interiorismo (no se mezclan servicios).
 */
export default function WhatsAppFloat({ whatsapp, t }: Props) {
  const pathname = usePathname();
  const service = pathname.split("/").includes("interiorismo") ? "interiorismo" : "arte";
  const message = whatsapp[service];
  const copy = t[service];
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const show = () => setVisible(true);
    if (document.documentElement.dataset.intro === "playing") {
      window.addEventListener(INTRO_DONE, show, { once: true });
      return () => window.removeEventListener(INTRO_DONE, show);
    }
    const id = setTimeout(show, 300);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const desktop = window.matchMedia("(min-width: 900px)");
    // la tarjeta no se abre si la sección de contacto está en pantalla, ni mientras
    // pasan las fotos del proceso (taparía el nombre de los pasos)
    const contactInView = () => {
      const c = document.getElementById("contacto");
      if (c && c.getBoundingClientRect().top < window.innerHeight * 0.9) return true;
      const pr = document.getElementById("proceso")?.getBoundingClientRect();
      return !!pr && pr.top < window.innerHeight * 0.5 && pr.bottom > window.innerHeight * 0.5;
    };
    const onScroll = () => setExpanded(desktop.matches && window.scrollY > window.innerHeight * 1.2 && !contactInView());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  const isOpen = expanded && !dismissed;

  return (
    <div className={`${styles.float} ${visible ? styles.visible : ""} ${isOpen ? styles.open : ""}`}>
      <div className={styles.card} aria-hidden={!isOpen}>
        <button className={`label ${styles.close}`} onClick={() => setDismissed(true)} aria-label={t.close} tabIndex={isOpen ? 0 : -1}>
          ✕
        </button>
        <p className={`serif ${styles.title}`}>{copy.title}</p>
        <WhatsAppLink message={message} service={service} source="tarjeta-flotante" className={`btn ${styles.cta}`}>
          {copy.cta}
        </WhatsAppLink>
      </div>

      <WhatsAppLink message={message} service={service} source="boton-flotante" className={styles.round} icon={false} ariaLabel={copy.cta}>
        <WhatsAppIcon />
      </WhatsAppLink>
    </div>
  );
}
