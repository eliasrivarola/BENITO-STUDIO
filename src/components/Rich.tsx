import { Fragment } from "react";

/**
 * Convierte "Obras *a medida*" en: Obras <em>a medida</em>.
 * Las palabras entre asteriscos se ven en serif itálica.
 */
export function rich(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : <Fragment key={i}>{part}</Fragment>,
  );
}

/** Texto plano sin asteriscos (para metadatos, aria-labels, etc.). */
export function plain(text: string) {
  return text.replace(/\*/g, "");
}
