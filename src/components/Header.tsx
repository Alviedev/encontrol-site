import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import styles from "./Header.module.css";
import menuStyles from "./Menu.module.css";
import Menu from "./Menu";
import { lang, switchLang, t } from "../i18n";

export const links = [
  ["/", t({ es: "Inicio", en: "Home" })],
  ["/events", t({ es: "Eventos", en: "Events" })],
  ["/developers", t({ es: "Devs", en: "Devs" })],
  ["/games", t({ es: "Juegos", en: "Games" })],
  ["/about", t({ es: "Nosotros", en: "Us" })],
  ["/contact", t({ es: "Contacto", en: "Contact" })],
] as const;

const other = lang === "es" ? "en" : "es";
const otherName = other === "en" ? "English" : "Español";

// Toolbar across the top: flat buttons that raise when pointed at, the current page
// pushed in. On phones the links fold into a drop-down menu.
function Header() {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Hide while scrolling down, show again as soon as the user scrolls up
  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 150);
  });

  return (
    <motion.header
      className={`win98 ${styles.header}`}
      animate={hidden ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.2, ease: "linear" }}
    >
      <Link to="/" className={styles.logo}>
        <img src="/encontrol_logo_animated.gif" alt="EnControl" />
      </Link>

      <nav className={styles.nav}>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `${menuStyles.trigger} ${styles.link} ${isActive ? styles.current : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
        <span className={styles.divider} />
        <button
          className={`${menuStyles.trigger} ${styles.link}`}
          onClick={() => switchLang(other)}
          lang={other}
        >
          {otherName}
        </button>
      </nav>

      <div className={styles.mobile}>
        <Menu
          label={t({ es: "Menú", en: "Menu" })}
          buttonClassName={`${menuStyles.trigger} ${styles.link}`}
          items={[
            ...links.map(([to, label]) => ({ to, label })),
            "separator",
            { label: otherName, onSelect: () => switchLang(other) },
          ]}
        />
      </div>
    </motion.header>
  );
}

export default Header;
