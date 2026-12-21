import Link from "next/link";
import { site } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import Logo from "./Logo";
import styles from "./Footer.module.css";

type Props = { locale: Locale; t: Dictionary["footer"]; nav: Dictionary["nav"]; a11y: Dictionary["a11y"] };

export default function Footer({ locale, t, nav, a11y }: Props) {
  const home = localePath(locale, "/");
  const links = [
    { href: localePath(locale, "/obras"), label: nav.obras },
    { href: localePath(locale, "/interiorismo"), label: nav.interiorismo },
    { href: localePath(locale, "/estudio"), label: nav.estudio },
    { href: localePath(locale, "/profesionales"), label: nav.profesionales },
  ];
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <ul className={styles.links}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="label">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="label">
              Instagram
            </a>
          </li>
        </ul>
        <a href="#top" className="label">
          {t.top} ↑
        </a>
      </div>
      <Link href={home} className={styles.big} aria-label={a11y.home}>
        <Logo layout="stacked" />
      </Link>
      <div className={`container ${styles.bottom}`}>
        <p className="label muted">
          © {new Date().getFullYear()} Benito Estudio — {t.rights}
        </p>
        <p className="label muted">{site.city}</p>
      </div>
    </footer>
  );
}
