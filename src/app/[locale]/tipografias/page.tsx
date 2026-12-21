import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Serif, Jost, Manrope } from "next/font/google";
import styles from "./page.module.css";

/**
 * Muestra de combinaciones tipográficas (página interna, no indexada).
 * Ver en /tipografias. Cuando se elija una, se aplica en app/[locale]/layout.tsx
 * y esta página se puede borrar.
 */
export const metadata: Metadata = { title: "Muestra tipográfica", robots: { index: false, follow: false } };

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"] });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400"] });
const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400"] });

const combos = [
  { id: "A", serif: cormorant, sans: jost, name: "Cormorant Garamond + Jost", note: "Clásica y delicada. La serif tiene contraste alto; Jost es geométrica, muy cercana al logo." },
  { id: "B", serif: instrument, sans: jost, name: "Instrument Serif + Jost", note: "Más editorial y contemporánea, con títulos más compactos y con más presencia." },
  { id: "C", serif: cormorant, sans: manrope, name: "Cormorant Garamond + Manrope", note: "Clásica en títulos, con una sans más neutra y legible en textos largos." },
  { id: "D", serif: instrument, sans: manrope, name: "Instrument Serif + Manrope", note: "La más moderna: títulos editoriales y textos limpios." },
];

export default function Tipografias() {
  return (
    <main className={styles.main}>
      <p className={styles.intro}>Muestra tipográfica — elegí una combinación (A, B, C o D)</p>
      {combos.map((c) => (
        <section key={c.id} className={styles.combo}>
          <header className={`${c.sans.className} ${styles.head}`}>
            <span>{c.id}</span>
            <span>{c.name}</span>
          </header>
          <p className={`${c.sans.className} ${styles.logo}`}>benito estudio</p>
          <h2 className={`${c.serif.className} ${styles.display}`}>
            Potencio tus espacios a través del <em>arte</em>
          </h2>
          <h3 className={`${c.serif.className} ${styles.h3}`}>
            ¿Sentís que a tu casa le falta algo? <em>(no, no es decoración)</em>
          </h3>
          <div className={`${c.sans.className} ${styles.row}`}>
            <nav className={styles.nav}>
              <span>Obras</span>
              <span>Cómo encargar</span>
              <span>Proceso</span>
              <span>Estudio</span>
            </nav>
            <p className={styles.body}>
              Soy arquitecta y pinto. Antes de empezar una obra miro el espacio: cómo entra la luz, qué escala tiene la
              pared, qué pide el ambiente. Obras a medida desde $300.000.
            </p>
          </div>
          <p className={`${c.sans.className} ${styles.note}`}>{c.note}</p>
        </section>
      ))}
    </main>
  );
}
