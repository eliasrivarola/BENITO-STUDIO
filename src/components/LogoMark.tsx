import { LOGO_PATH, LOGO_VIEWBOX } from "./logo-path";

/**
 * Símbolo de Benito Estudio (vectorizado desde logo.png con `npm run logo`).
 * Toma el color del texto (currentColor), así sirve sobre fondo claro u oscuro.
 */
export default function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path fill="currentColor" fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}
