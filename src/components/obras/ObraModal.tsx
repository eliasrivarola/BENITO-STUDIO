"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Obra } from "@/data/obras";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { Flip, gsap } from "@/lib/gsap";
import { lockScroll } from "@/lib/lenis";
import WhatsAppLink from "../WhatsAppLink";
import ObraFicha from "./ObraFicha";
import styles from "./ObraModal.module.css";

type Props = {
  obras: Obra[];
  index: number | null;
  /** Elemento desde el que "viaja" la imagen (Flip). Sin origen: aparece con cortina. */
  origin: HTMLElement | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
  locale: Locale;
  t: Dictionary["obras"];
  whatsappObraMessage: string;
};

/** Vista ampliada de una obra (dialog nativo: foco, Escape y accesibilidad). */
export default function ObraModal({ obras, index, origin, onClose, onNavigate, locale, t, whatsappObraMessage }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const imageWrap = useRef<HTMLDivElement>(null);
  const [foto, setFoto] = useState(0);
  const obra = index !== null ? obras[index] : null;
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d || !obra || d.open) return;
    d.showModal();
    lockScroll(true);
    if (reduced()) return;

    const items = d.querySelectorAll("[data-anim]");
    if (origin && imageWrap.current) {
      // La imagen viaja desde la tarjeta hasta su lugar en la vista ampliada
      const vars = Flip.fit(imageWrap.current, origin, { scale: true, getVars: true }) as gsap.TweenVars;
      gsap.fromTo(d, { backgroundColor: "rgba(244,239,231,0)" }, { backgroundColor: "rgba(244,239,231,1)", duration: 0.6, ease: "power2.out" });
      gsap.from(imageWrap.current, { ...vars, duration: 1, ease: "benito" });
    } else {
      gsap.fromTo(d, { clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0% 0 0% 0)", duration: 0.9, ease: "benito" });
    }
    gsap.from(items, { y: 30, opacity: 0, stagger: 0.06, delay: 0.4, duration: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [obra]);

  useEffect(() => setFoto(0), [index]);

  const close = () => {
    const d = dialog.current;
    if (!d) return;
    const done = () => {
      gsap.set(d, { clearProps: "all" });
      d.close();
      lockScroll(false);
      onClose();
    };
    if (reduced()) return done();
    gsap.to(d, { opacity: 0, duration: 0.45, ease: "power2.inOut", onComplete: done });
  };

  const go = (dir: 1 | -1) => {
    if (index === null) return;
    onNavigate((index + dir + obras.length) % obras.length);
  };

  useEffect(() => {
    if (!obra) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });


  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      aria-labelledby="obra-modal-title"
      data-lenis-prevent
    >
      {obra && (
        <div className={styles.inner}>
          <div className={styles.media}>
            <div ref={imageWrap} className={styles.imageWrap}>
              <Image
                key={obra.slug + foto}
                src={obra.fotos[foto].src}
                alt={obra.fotos[foto].alt[locale]}
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
                quality={80}
                className={styles.image}
              />
            </div>
            {obra.fotos.length > 1 && (
              <div className={styles.thumbs}>
                {obra.fotos.map((f, i) => (
                  <button
                    key={f.src}
                    className={`${styles.thumb} ${i === foto ? styles.thumbActive : ""}`}
                    onClick={() => setFoto(i)}
                    aria-label={f.alt[locale]}
                  >
                    <Image src={f.src} alt="" fill sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.info}>
            <div className={styles.top}>
              <span />
              <button className={`label ${styles.close}`} onClick={close} autoFocus>
                {t.close} ✕
              </button>
            </div>

            <h2 id="obra-modal-title" className={`serif ${styles.title}`} data-anim>
              {obra.titulo}
            </h2>
            {obra.descripcion && (
              <p className={styles.desc} data-anim>
                {obra.descripcion[locale]}
              </p>
            )}

            <ObraFicha obra={obra} locale={locale} t={t} className={styles.specs} />

            <div className={styles.actions} data-anim>
              <WhatsAppLink message={`${whatsappObraMessage} "${obra.titulo}"`} service="arte" source="obra-modal" className="btn">
                {obra.estado === "disponible" ? t.ask : t.askSimilar}
              </WhatsAppLink>
              <Link href={localePath(locale, `/obras/${obra.slug}`)} className="label ulink">
                {t.view} →
              </Link>
            </div>

            <div className={styles.pager}>
              <button className="label" onClick={() => go(-1)}>
                ← {t.prev}
              </button>
              <button className="label" onClick={() => go(1)}>
                {t.next} →
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
