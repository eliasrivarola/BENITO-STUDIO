"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { gsap } from "@/lib/gsap";
import { lockScroll } from "@/lib/lenis";
import Logo from "./Logo";
import WhatsAppLink from "./WhatsAppLink";
import styles from "./Header.module.css";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
  whatsapp: Dictionary["whatsapp"];
  /** Textos de los dos botones de contacto (menú en celular) */
  ctas: { arte: string; interiorismo: string };
};

/** Hora local de Córdoba (se actualiza cada 30 s). */
function Clock({ city, locale }: { city: string; locale: Locale }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: site.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [locale]);
  return (
    <span className={`label ${styles.clock}`}>
      {city} <span className={styles.time}>{time}</span>
    </span>
  );
}

export default function Header({ locale, nav, a11y, whatsapp, ctas }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const home = localePath(locale, "/");
  const links = [
    { id: "obras", label: nav.obras, href: localePath(locale, "/obras") },
    { id: "interiorismo", label: nav.interiorismo, href: localePath(locale, "/interiorismo") },
    { id: "estudio", label: nav.estudio, href: localePath(locale, "/estudio") },
    { id: "contacto", label: nav.contacto, href: "" }, // se calcula abajo, según la página
  ];

  // Ruta equivalente en el otro idioma
  const bare = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const other: Locale = locale === "es" ? "en" : "es";
  // "Contacto" baja a la sección de contacto de la página donde estás.
  // En la página de una obra, lleva al contacto de /obras.
  const contactPath = bare.startsWith("/obras/") ? "/obras" : bare;
  links[links.length - 1].href = `${localePath(locale, contactPath)}#contacto`;
  const isActive = (id: string) => bare === `/${id}` || bare.startsWith(`/${id}/`);
  // En /interiorismo el botón del menú consulta por interiorismo; en el resto, por una obra
  const service = isActive("interiorismo") ? "interiorismo" : "arte";

  // Fondo al scrollear + se oculta al bajar y aparece al subir
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > window.innerHeight * 0.6);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú móvil
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open || wasOpen.current) lockScroll(open);
    document.documentElement.classList.toggle("menu-open", open);
    wasOpen.current = open;
    const el = menuRef.current;
    if (!el || !open) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "benito" });
      gsap.from(el.querySelectorAll("li"), { yPercent: 100, opacity: 0, stagger: 0.05, delay: 0.25, duration: 0.9 });
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <a href="#main" className={styles.skip}>
        {a11y.skip}
      </a>
      <header className={`${styles.header} ${scrolled || open ? styles.solid : ""} ${hidden && !open ? styles.hidden : ""}`}>
        <Link href={home} className={styles.logo} aria-label={a11y.home}>
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label={a11y.mainNav}>
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className={`label ${styles.link} ${isActive(l.id) ? styles.active : ""}`} aria-current={isActive(l.id) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.right}>
          <Clock city={nav.city} locale={locale} />
          <Link href={localePath(other, bare)} className={`label ${styles.lang}`} hrefLang={other}>
            <span className={styles.langActive}>{locale}</span>
            <span aria-hidden>/</span>
            <span>{other}</span>
          </Link>
          <WhatsAppLink message={whatsapp[service]} service={service} source="menu" className={`label ${styles.pill}`} icon={false}>
            {nav.cta}
            <span className={styles.pillDot} aria-hidden>
              →
            </span>
          </WhatsAppLink>
          <button className={`label ${styles.burger}`} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu">
            {open ? nav.close : nav.menu}
          </button>
        </div>
      </header>

      {open && (
        <div ref={menuRef} id="mobile-menu" className={styles.menu}>
          <ul>
            {links.map((l) => (
              <li key={l.id}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  <span className="serif">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          {/* pie del menú: un botón por servicio, Instagram y la hora */}
          <div className={styles.menuFoot}>
            <WhatsAppLink message={whatsapp.arte} service="arte" source="menu-celular" className="btn">
              {ctas.arte}
            </WhatsAppLink>
            <WhatsAppLink message={whatsapp.interiorismo} service="interiorismo" source="menu-celular" className="btn btn--light">
              {ctas.interiorismo}
            </WhatsAppLink>
            <div className={styles.menuMeta}>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="label">
                {site.instagram.handle}
              </a>
              <Clock city={nav.city} locale={locale} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
