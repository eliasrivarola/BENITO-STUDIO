import { formatMedidas, type Obra } from "@/data/obras";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";

type Props = { obra: Obra; locale: Locale; t: Dictionary["obras"]; className?: string };

/**
 * Ficha de la obra: muestra solo los datos cargados (medidas, técnica, año).
 * El estado se muestra solo si es "disponible" o "vendida" (todas son a pedido
 * por defecto). Si no hay ningún dato, no se muestra nada.
 */
export default function ObraFicha({ obra, locale, t, className }: Props) {
  const filas = [
    obra.medidas && { label: t.measures, value: formatMedidas(obra.medidas, locale) },
    obra.tecnica && { label: t.technique, value: obra.tecnica[locale] },
    obra.anio && { label: t.year, value: String(obra.anio) },
    obra.estado !== "encargo" && { label: t.state, value: t.status[obra.estado] },
  ].filter(Boolean) as { label: string; value: string }[];

  if (filas.length === 0) return null;

  return (
    <dl className={className} data-anim>
      {filas.map((f) => (
        <div key={f.label}>
          <dt className="label muted">{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
