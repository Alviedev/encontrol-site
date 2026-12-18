import styles from "./Contact.module.css";
import { BLUESKY_URL, DISCORD_INVITE, INSTAGRAM_URL } from "../data/socials";
import { FaInstagram, FaEnvelope } from "react-icons/fa";
import { FaBluesky, FaDiscord } from "react-icons/fa6";
import { t } from "../i18n";
import { usePageMeta } from "../meta";
import Window from "../components/Window";
import PageHeader from "../components/PageHeader";

const heading = { es: "Contacto", en: "" };

// Credits: what the site is made with, and who made it
type Credit = {
  what: { es: string; en: string };
  items: { href: string; name: string; note: { es: string; en: string } }[];
};

const CREDITS: Credit[] = [
  {
    what: { es: "Fondo de la página de inicio", en: "Home page wallpaper" },
    items: [
      {
        href: "https://commons.wikimedia.org/wiki/File:Cerro_de_La_Silla_on_a_warm_day_(Unsplash).jpg",
        name: "Cerro de La Silla on a warm day",
        note: {
          es: "foto de Hafid Davila (HDavilaMedia), dominio público (CC0), vía Wikimedia Commons",
          en: "photo by Hafid Davila (HDavilaMedia), public domain (CC0), via Wikimedia Commons",
        },
      },
      {
        href: "https://imagemagick.org",
        name: "ImageMagick",
        note: {
          es: "efecto pixelado: reducida a 640 px y a 32 colores con difuminado Floyd–Steinberg",
          en: "pixel effect: shrunk to 640 px and 32 colors with Floyd–Steinberg dithering",
        },
      },
    ],
  },
  {
    what: { es: "Ventanas y tipografía", en: "Windows and type" },
    items: [
      {
        href: "https://jdan.github.io/98.css/",
        name: "98.css",
        note: {
          es: "de Jordan Scales (MIT), con su fuente Pixelated MS Sans Serif",
          en: "by Jordan Scales (MIT), with its Pixelated MS Sans Serif font",
        },
      },
      {
        href: "https://rubjo.github.io/victor-mono/",
        name: "Victor Mono",
        note: {
          es: "de Rune Bjørnerås (SIL Open Font License 1.1)",
          en: "by Rune Bjørnerås (SIL Open Font License 1.1)",
        },
      },
    ],
  },
  {
    what: { es: "Íconos", en: "Icons" },
    items: [
      {
        href: "https://react-icons.github.io/react-icons/",
        name: "react-icons",
        note: { es: "(MIT), con íconos de:", en: "(MIT), with icons from:" },
      },
      {
        href: "https://fontawesome.com",
        name: "Font Awesome Free",
        note: { es: "(CC BY 4.0)", en: "(CC BY 4.0)" },
      },
      {
        href: "https://simpleicons.org",
        name: "Simple Icons",
        note: { es: "(CC0)", en: "(CC0)" },
      },
    ],
  },
  {
    what: { es: "Código", en: "Code" },
    items: [
      {
        href: "https://react.dev",
        name: "React",
        note: { es: "(MIT)", en: "(MIT)" },
      },
      {
        href: "https://reactrouter.com",
        name: "React Router",
        note: { es: "(MIT)", en: "(MIT)" },
      },
      {
        href: "https://motion.dev",
        name: "Framer Motion",
        note: { es: "(MIT)", en: "(MIT)" },
      },
      {
        href: "https://github.com/rosskhanas/react-qr-code",
        name: "react-qr-code",
        note: { es: "(MIT)", en: "(MIT)" },
      },
      {
        href: "https://vite.dev",
        name: "Vite",
        note: { es: "y", en: "and" },
      },
      {
        href: "https://playwright.dev",
        name: "Playwright",
        note: { es: "para armar el sitio", en: "to build the site" },
      },
      {
        href: "https://sharp.pixelplumbing.com",
        name: "sharp",
        note: {
          es: "(Apache 2.0), para comprimir imágenes",
          en: "(Apache 2.0), to compress images",
        },
      },
    ],
  },
];

function Contact() {
  usePageMeta({ title: t(heading) });
  return (
    <div>
      <PageHeader title={t(heading)}>
        <p>Entremos en contacto! Estamos presentes en los siguientes medios:</p>
      </PageHeader>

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

      <Window
        as="section"
        title={t({ es: "Créditos", en: "Credits" })}
        titleAs="h2"
        className={styles.credits}
        bodyClassName={styles.card}
      >
        <p>
          {t({
            es: "Este sitio fue hecho por personas, para personas, utilizando obras gratis y disponibles. Gracias a:",
            en: "This site was built by people, for people, using free and available works. Thank you to:",
          })}
        </p>
        <dl className={styles.creditList}>
          {CREDITS.map(({ what, items }) => (
            <div key={what.es}>
              <dt>{t(what)}</dt>
              {items.map(({ href, name, note }) => (
                <dd key={name}>
                  <a href={href} target="_blank" rel="noreferrer">
                    {name}
                  </a>{" "}
                  {t(note)}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </Window>
    </div>
  );
}

export default Contact;
