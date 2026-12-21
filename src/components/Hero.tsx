"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { gsap, MQ, onIntroDone, SplitText, useGSAP, type MQConditions } from "@/lib/gsap";
import { rich } from "./Rich";
import WhatsAppLink from "./WhatsAppLink";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; whatsappMessage: string; locale: Locale };

/**
 * Hero (ref. Impasto):
 * - Fondo crema, tres palabras enormes apiladas (ARTE / ESPACIO / ESCALA).
 * - Un rectángulo con imagen/video del proceso en blanco y negro, encima;
 *   donde las letras lo cruzan, el texto invierte su color (mix-blend difference).
 * - Al hacer scroll el rectángulo crece hasta ocupar toda la pantalla,
 *   toma color y las palabras suben y se van.
 * - Mensaje paraguas + botón a WhatsApp (arte, la puerta de entrada) y link a
 *   Interiorismo, visibles desde el primer momento.
 */
export default function Hero({ t, whatsappMessage, locale }: Props) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // El video no frena la carga inicial: primero se ve la imagen fija y el video
  // se descarga recién cuando termina la intro (en celular, una versión más liviana).
  // Con reduced-motion no se carga.
  useEffect(() => {
    const v = video.current;
    if (!v || !site.hero.video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return onIntroDone(() => {
      const mobile = window.matchMedia("(max-width: 899.98px)").matches;
      v.src = (mobile && site.hero.videoMobile) || site.hero.video!;
      v.play().catch(() => {});
    });
  }, []);

  useGSAP(
    () => {
      const el = root.current!;
      const media = el.querySelector<HTMLElement>(`.${styles.media}`)!;
      const words = gsap.utils.toArray<HTMLElement>(`.${styles.word}`, el);
      // Elementos resueltos acá (no con selectores dentro del callback): la entrada
      // corre cuando termina la intro, fuera del alcance de useGSAP.
      const frame = el.querySelector<HTMLElement>(`.${styles.frame}`)!;
      const bottomItems = gsap.utils.toArray<HTMLElement>(`.${styles.bottom} > *`, el);
      const bottom = el.querySelector<HTMLElement>(`.${styles.bottom}`)!;
      const mm = gsap.matchMedia();

      mm.add(MQ, (ctx) => {
        const { desktop, mobile } = ctx.conditions as MQConditions;
        if (!desktop && !mobile) return;

        // Entrada (después de la intro)
        const split = SplitText.create(words, { type: "chars", mask: "chars" });
        gsap.set(split.chars, { yPercent: 110 });
        gsap.set(bottomItems, { autoAlpha: 0, y: 24 });
        gsap.set(frame, { scale: 0.86, autoAlpha: 0 });

        const off = onIntroDone(() => {
          gsap
            .timeline()
            .to(frame, { scale: 1, autoAlpha: 1, duration: 1.3, ease: "benito" }, 0)
            .to(split.chars, { yPercent: 0, stagger: 0.025, duration: 1.1 }, 0.1)
            .to(bottomItems, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 1 }, 0.4);
        });

        // Scroll: el rectángulo se expande y las palabras se van
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: desktop ? 0.6 : true },
        });
        tl.to(media, { "--p": 1, duration: 1 }, 0)
          .to(words, { yPercent: -60, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0)
          .to(bottom, { autoAlpha: 0, y: -30, duration: 0.3 }, 0);

        return () => {
          off();
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.sticky}>
        <div className={styles.media} style={{ ["--ratio" as string]: site.hero.video ? site.hero.videoRatio : site.hero.imageRatio }}>
          <div className={styles.frame}>
            <Image
              src={site.hero.video ? site.hero.videoPoster : site.hero.image}
              alt={site.hero.video ? t.videoAlt : t.imageAlt}
              fill
              priority
              sizes="100vw"
              quality={80}
              className={styles.img}
            />
            {site.hero.video && (
              <video
                ref={video}
                className={`${styles.img} ${styles.video}`}
                muted
                loop
                playsInline
                preload="none"
                poster={site.hero.videoPoster}
                aria-hidden
              />
            )}
          </div>
        </div>

        <div className={styles.words} aria-hidden>
          {t.words.map((w) => (
            <span key={w} className={`serif ${styles.word}`}>
              {w}
            </span>
          ))}
        </div>

        <div className={styles.bottom}>
          <h1 id="hero-title" className={`serif ${styles.title}`}>
            {rich(t.title)}
          </h1>
          <p className={styles.text}>{t.text}</p>
          <div className={styles.actions}>
            <WhatsAppLink message={whatsappMessage} service="arte" source="hero" className={`btn ${styles.cta}`}>
              {t.cta}
            </WhatsAppLink>
            <Link href={localePath(locale, "/interiorismo")} className="label ulink">
              {t.secondary} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
