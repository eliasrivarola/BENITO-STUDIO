"use client";

import Image from "next/image";
import { useRef } from "react";
import { proceso } from "@/data/proceso";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { gsap, MQ, useGSAP, type MQConditions } from "@/lib/gsap";
import LoopVideo from "./LoopVideo";
import { rich } from "./Rich";
import styles from "./Proceso.module.css";

type Props = { t: Dictionary["proceso"]; locale: Locale };

/**
 * Proceso (ref. Gray Sunderland): en desktop la sección queda fijada y el
 * scroll vertical se convierte en movimiento horizontal; las fotos entran
 * derechas, con un fundido y una leve subida. En celular: lista vertical normal.
 */
export default function Proceso({ t, locale }: Props) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        const { desktop, mobile } = ctx.conditions as MQConditions;
        const section = root.current!;
        const el = track.current!;
        const cards = gsap.utils.toArray<HTMLElement>(`.${styles.card}`, el);

        if (mobile) {
          cards.forEach((c) =>
            gsap.from(c, { y: 30, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 90%", once: true } }),
          );
          return;
        }
        if (!desktop) return;

        const distance = () => el.scrollWidth - window.innerWidth;
        // la sección mide lo que dura el recorrido lateral + el alto del bloque fijo
        const sticky = section.firstElementChild as HTMLElement;
        const setHeight = () => (section.style.height = `${distance() + sticky.offsetHeight}px`);
        setHeight();

        const scroll = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefreshInit: setHeight,
          },
        });

        // Cada imagen entra derecha, con un fundido y una leve subida
        cards.forEach((c) => {
          gsap.from(c, {
            opacity: 0,
            y: 30,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: c, containerAnimation: scroll, start: "left 88%", once: true },
          });
        });

        return () => (section.style.height = "");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="proceso" className={styles.section} aria-labelledby="proceso-title">
      <div className={styles.sticky}>
        <div ref={track} className={styles.track}>
          <header className={styles.intro}>
            <h2 id="proceso-title" className="h2">
              {rich(t.title)}
            </h2>
            <p className="lead">{t.text}</p>
          </header>

          {proceso.map((item, i) => (
            <figure key={item.src} className={`${styles.card} ${i % 2 ? styles.low : ""}`} style={{ ["--ratio" as string]: item.ratio }}>
              <div className={styles.frame}>
                <Image src={item.src} alt={item.alt[locale]} fill sizes="(max-width: 900px) 90vw, 40vw" quality={75} />
                {item.video && <LoopVideo src={item.video} poster={item.src} className={styles.video} />}
              </div>
              {/* cada foto es un paso del proceso */}
              <figcaption className={styles.step}>
                <span className="label muted">{String(i + 1).padStart(2, "0")}</span>
                <span className={`serif ${styles.stepTitle}`}>{item.caption[locale]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
