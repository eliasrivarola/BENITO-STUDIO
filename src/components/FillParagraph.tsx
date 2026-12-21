"use client";

import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP, type MQConditions } from "@/lib/gsap";

/**
 * Párrafo grande que se "rellena" palabra por palabra con el scroll
 * (ref. Flatline): las palabras pasan de gris claro a negro.
 */
export default function FillParagraph({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        const { desktop, mobile } = ctx.conditions as MQConditions;
        if (!desktop && !mobile) return;
        const split = SplitText.create(ref.current!, { type: "words", autoSplit: true, onSplit: (self) =>
          gsap.fromTo(
            self.words,
            { color: "#cfc5b8" },
            {
              color: "#141210",
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          ),
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}
