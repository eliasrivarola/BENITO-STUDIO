"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP, type MQConditions } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /**
   * "chars": letra por letra (títulos) · "lines": línea por línea (párrafos).
   * En celular "chars" se degrada a "words" para ser más liviano.
   */
  type?: "chars" | "lines";
  delay?: number;
  /** Si es false, anima al montar en vez de al hacer scroll. */
  scroll?: boolean;
  id?: string;
};

/**
 * Título que se revela desde una máscara (inspirado en las referencias
 * de Flatline / s-tmro). Sin JS o con reduced-motion se ve estático.
 */
export default function SplitReveal({ as: Tag = "div", children, className, type = "chars", delay = 0, scroll = true, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MQ, (ctx) => {
        const { desktop, mobile } = ctx.conditions as MQConditions;
        if (!desktop && !mobile) return; // reduced motion

        const unit = type === "lines" ? "lines" : desktop ? "chars" : "words";
        const split = SplitText.create(el, {
          type: unit === "lines" ? "lines" : `lines,words${unit === "chars" ? ",chars" : ""}`,
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            const targets = self[unit];
            return gsap.from(targets, {
              yPercent: 110,
              rotate: unit === "chars" ? 4 : 0,
              duration: unit === "chars" ? 1.2 : 1.1,
              stagger: unit === "chars" ? 0.018 : unit === "words" ? 0.04 : 0.09,
              delay,
              scrollTrigger: scroll ? { trigger: el, start: "top 88%", once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
