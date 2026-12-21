import Reveal from "./Reveal";
import styles from "./InfoList.module.css";

type Props = { items: readonly { title: string; text: string }[]; note?: string };

/**
 * Lista de datos en columnas (Envíos, Interiorismo, Profesionales).
 * Los textos "[A CONFIRMAR]" se ven atenuados para que se note que faltan.
 */
export default function InfoList({ items, note }: Props) {
  return (
    <Reveal variant="fade">
      <dl className={styles.list}>
        {items.map((it) => {
          const pending = it.text.startsWith("[");
          return (
            <div key={it.title} className={styles.item}>
              <dt className="serif">{it.title}</dt>
              <dd className={pending ? "muted" : undefined}>{it.text}</dd>
            </div>
          );
        })}
      </dl>
      {note && <p className={`label muted ${styles.note}`}>{note}</p>}
    </Reveal>
  );
}
