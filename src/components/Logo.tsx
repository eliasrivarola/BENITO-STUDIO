import LogoMark from "./LogoMark";
import styles from "./Logo.module.css";

type Props = {
  className?: string;
  /** "inline": símbolo al costado del nombre (menú) · "stacked": símbolo arriba (footer) */
  layout?: "inline" | "stacked";
};

/**
 * Logo de Benito Estudio: símbolo (vectorizado desde logo.png) + nombre
 * "benito estudio" en sans minúscula con letras espaciadas.
 */
export default function Logo({ className = "", layout = "inline" }: Props) {
  return (
    <span className={`${styles.logo} ${styles[layout]} ${className}`} aria-label="benito estudio" role="img">
      <LogoMark className={styles.mark} />
      <span className={styles.name} aria-hidden>
        <span>benito</span>
        <span>estudio</span>
      </span>
    </span>
  );
}
