"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, MQ, useGSAP, type MQConditions } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /**
   * "mask": la imagen se descubre con clip-path + leve zoom-out (s-tmro).
   * "fade": aparece subiendo suavemente (textos, bloques).
   */
  variant?: "mask" | "fade";
  /** Desplazamiento parallax (solo desktop). 0 = sin parallax. */
  parallax?: number;
  delay?: number;
};

export default function Reveal({ children, className, style, variant = "mask", parallax = 0, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const inner = el.firstElementChild as HTMLElement | null;
      const mm = gsap.matchMedia();

      mm.add(MQ, (ctx) => {
        const { desktop, mobile } = ctx.conditions as MQConditions;
        if (!desktop && !mobile) return;

        const st = { trigger: el, start: "top 90%", once: true };
        if (variant === "mask") {
          gsap.fromTo(
            el,
            { clipPath: "inset(18% 8% 18% 8%)", opacity: mobile ? 0 : 1 },
            { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: mobile ? 1 : 1.6, ease: "expo.inOut", delay, scrollTrigger: st },
          );
          if (inner && desktop) {
            gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.9, ease: "expo.out", delay, scrollTrigger: st });
          }
        } else {
          gsap.from(el, { y: mobile ? 24 : 48, opacity: 0, duration: 1.2, delay, scrollTrigger: st });
        }

        if (parallax && desktop && inner) {
          gsap.fromTo(
            inner,
            { yPercent: -parallax },
            { yPercent: parallax, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} style={{ overflow: variant === "mask" ? "hidden" : undefined, ...style }}>
      {children}
    </div>
  );
}
