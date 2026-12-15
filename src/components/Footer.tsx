import styles from "./Footer.module.css";
import { BLUESKY_URL, DISCORD_INVITE, INSTAGRAM_URL } from "../data/socials";
import { FaInstagram, FaDiscord } from "react-icons/fa";
import { FaBluesky } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { t } from "../i18n";
import { supporters } from "../data/support";

function Footer() {
  return (
    <footer className={styles.footer}>
      <section className={styles.support}>
        <p className={styles.label}>
          {t({ es: "Con el apoyo de:", en: "With support from:" })}
        </p>
        <div className={styles.supporters}>
          {supporters.map((supporter) => (
            <a
              key={supporter.id}
              href={supporter.url}
              target="_blank"
              rel="noreferrer"
            >
              <img
                className={styles.supportImage}
                src={supporter.logo}
                alt={supporter.name}
              />
            </a>
          ))}
        </div>
        {/* Trademark lines some sponsors require with their logo: kept right under the logos */}
        {supporters.map(
          (supporter) =>
            supporter.note && (
              <p key={supporter.id} className={styles.copyright}>
                {supporter.note}
              </p>
            ),
        )}
      </section>

      <div className={styles.social}>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href={BLUESKY_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Bluesky"
        >
          <FaBluesky />
        </a>
        <a
          href={DISCORD_INVITE}
          target="_blank"
          rel="noreferrer"
          aria-label="Discord"
        >
          <FaDiscord />
        </a>
      </div>
      <Link className={styles.link} to="/showreel">
        Showreel
      </Link>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} EnControl.{" "}
        {t({
          es: "Todos los derechos reservados.",
          en: "All rights reserved.",
        })}
      </p>
    </footer>
  );
}

export default Footer;
