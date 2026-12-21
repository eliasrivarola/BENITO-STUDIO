import Image from "next/image";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/es";
import Reveal from "./Reveal";
import styles from "./Estudio.module.css";

type Props = { t: Dictionary["estudio"]; alt: string };

/** Página /estudio: foto, presentación de Josefina y principios (todo con fundido simple). */
export default function Estudio({ t, alt }: Props) {
  return (
    <div className={styles.grid}>
      <Reveal variant="fade" className={styles.frame}>
        <div className={styles.inner}>
          <Image src={site.sobreImage} alt={alt} fill sizes="(max-width: 900px) 100vw, 45vw" quality={80} />
        </div>
      </Reveal>

      <Reveal variant="fade" delay={0.1} className={styles.text}>
        {t.paragraphs.map((p, i) => (
          <p key={i} className={styles.p}>
            {p}
          </p>
        ))}
        <dl className={styles.principles}>
          {t.principles.map((pr) => (
            <div key={pr.title}>
              <dt className="serif">{pr.title}</dt>
              <dd>{pr.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
