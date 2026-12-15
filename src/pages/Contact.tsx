import styles from "./Contact.module.css";
import { BLUESKY_URL, DISCORD_INVITE, INSTAGRAM_URL } from "../data/socials";
import { FaInstagram, FaEnvelope } from "react-icons/fa";
import { FaBluesky, FaDiscord } from "react-icons/fa6";
import { t } from "../i18n";
import { usePageMeta } from "../meta";
import Window from "../components/Window";

const heading = { es: "Contacto", en: "" };

function Contact() {
  usePageMeta({ title: t(heading) });
  return (
    <div>
      <section className={styles.intro}>
        <h1>{t(heading)}</h1>
        <p>Entremos en contacto! Estamos presentes en los siguientes medios:</p>
      </section>

      <div className={styles.grid}>
        <Window
          as="section"
          title="Redes sociales"
          titleAs="h2"
          bodyClassName={styles.card}
        >
          <p>Síguenos para estar al tanto de novedades, eventos y más.</p>
          <div className={styles.socialLinks}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              <FaInstagram />
              <span>Instagram</span>
            </a>
            <a
              href={BLUESKY_URL}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              <FaBluesky />
              <span>Bluesky</span>
            </a>
          </div>
        </Window>

        <Window
          as="section"
          title="Contacto directo"
          titleAs="h2"
          bodyClassName={styles.card}
        >
          <p>
            Para una comunicacion mas directa, favor de mandarnos un correo o
            mensaje en discord.
          </p>
          <a href="mailto:contact@encontrol.dev" className={styles.socialLink}>
            <FaEnvelope />
            <span>contact@encontrol.dev</span>
          </a>
          <a
            href={DISCORD_INVITE}
            target="_blank"
            rel="noreferrer"
            className={styles.socialLink}
          >
            <FaDiscord />
            Unirse al servidor
          </a>
        </Window>
      </div>
    </div>
  );
}

export default Contact;
