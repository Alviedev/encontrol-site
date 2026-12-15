import { useEffect } from "react";
import styles from "./Home.module.css";
import {
  DISCORD_INVITE,
  discordCounts,
  INSTAGRAM_URL,
  INSTAGRAM_FOLLOWERS,
} from "../data/socials";
import UpcomingEvents from "../components/UpcomingEvents";
import FeaturedGame from "../components/FeaturedGame";
import GameGrid from "../components/GameGrid";
import SectionHeader from "../components/SectionHeader";
import { getDevelopers, getFeaturedGame, getGames } from "../data/catalog";
import { isReleased } from "../data/common";
import { events, isPast } from "../data/events";
import Window from "../components/Window";
import windowStyles from "../components/Window.module.css";
import { FaDiscord, FaInstagram } from "react-icons/fa";
import { t } from "../i18n";
import { usePageMeta } from "../meta";

const WAVE_WIDTH = 400;
const WAVE_HEIGHT = 30;
const WAVE_PERIODS = 2;
const WAVE_AMPLITUDE = 10;

function buildSineWavePath() {
  const steps = 400;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (WAVE_WIDTH / steps) * i;
    const y =
      WAVE_HEIGHT / 2 -
      WAVE_AMPLITUDE * Math.sin((x / WAVE_WIDTH) * WAVE_PERIODS * Math.PI * 2);
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `M${points.join(" L")}`;
}

const SINE_WAVE_PATH = buildSineWavePath();

// "¿Qué hacemos?": what the community does, name and description
const ACTIVITIES = [
  [
    { es: "Meetups presenciales", en: "In-person meetups" },
    {
      es: "Juntadas de presentaciones y networking en diversas sedes. No hay un fin en particular para las presentaciones, puede ser presentarse a la comunidad, compartir progreso, promocionar proyectos propios.",
      en: "Get-togethers with presentations and networking in diverse sites. Presentations don't have a particular topic, presenters are invited to introduce themselves to the community, share progress or knowledge, and promote projects they're working on.",
    },
  ],
  [
    { es: "Coworking", en: "Coworking" },
    {
      es: "Espacio semanal para trabajar, compartir trabajo o simplemente platicar en torno a la industria.",
      en: "Virtual space to work in tandem with other members of the community, share help and receive help, as well as simply chatting about industry topics.",
    },
  ],
  [
    { es: "Bytes presenciales", en: "In-person bytes" },
    {
      es: "Presencia en eventos locales como convenciones, artist alleys y conferencias.",
      en: "Local presence in local events such as conventions, artist alleys and conferences.",
    },
  ],
];

// Welcome window's status bar: what the community adds up to, counted from the data
const gameCount = getGames().length;
const studioCount = getDevelopers().length;
// Meetups are numbered ("Meetup 001", "Meetup (015)"): the last one held gives the count,
// even when an old one is missing from the list
const meetupCount = Math.max(
  0,
  ...events
    .filter((e) => isPast(e))
    .map((e) => Number(e.title.match(/^Meetup \(?(\d+)/)?.[1] ?? 0)),
);

// "Recent releases": newest games, leaving out the one already featured above
const SHELF_SIZE = 8;
const featured = getFeaturedGame();
// (sorted here, not in catalog.ts: common.ts's date helpers need the browser, and the
// build's data check loads catalog.ts outside one)
const latest = getGames()
  .filter((game) => game.id !== featured.id && isReleased(game.release))
  .sort((a, b) =>
    a.release.type === "date" && b.release.type === "date"
      ? b.release.value.localeCompare(a.release.value)
      : 0,
  )
  .slice(0, SHELF_SIZE);

function Home() {
  usePageMeta();

  // The Cerro de la Silla wallpaper (style.css) is for this page only
  useEffect(() => {
    document.body.dataset.wallpaper = "cerro";
    return () => {
      delete document.body.dataset.wallpaper;
    };
  }, []);

  return (
    <div>
      <section className={styles.hero}>
        {/* Like the window Windows 98 opened with: a dark banner with the logo and the
            greeting, then a few lines of plain text */}
        <Window
          title={t({ es: "Bienvenido", en: "Welcome" })}
          className={styles.welcome}
          bodyClassName={styles.welcomeBody}
          status={[
            discordCounts.members &&
              `${discordCounts.members} ${t({ es: "miembros", en: "members" })}`,
            `${gameCount} ${t({ es: "juegos", en: "games" })}`,
            `${studioCount} ${t({ es: "estudios", en: "studios" })}`,
            `${meetupCount} meetups`,
          ]}
        >
          <div className={styles.banner}>
            <img
              src="/encontrol_logo_white.png"
              alt="EnControl"
              className={styles.logo}
            />
            <svg
              className={styles.wave}
              viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className={styles.wavePath} d={SINE_WAVE_PATH} />
            </svg>
            <h1>
              {t({ es: "Bienvenido a EnControl", en: "Welcome to EnControl" })}
            </h1>
          </div>
          <div className={styles.welcomeText}>
            <p>
              {t({
                es: "La comunidad abierta de desarrolladores de videojuegos más grande de Monterrey.",
                en: "The largest videogame developer community in Monterrey, Mexico",
              })}
            </p>
            <p>
              {t({
                es: "Participa a traves de los siguientes medios:",
                en: "Join using the following links:",
              })}
            </p>
          </div>
        </Window>
        <div className={styles.grid}>
          <Window
            as="section"
            title={t({ es: "Únete al Discord", en: "Join our Discord" })}
            titleAs="h2"
            bodyClassName={styles.card}
            status={
              discordCounts.members && [
                `${discordCounts.members} ${t({ es: "miembros", en: "members" })}`,
                discordCounts.online &&
                  `${discordCounts.online} ${t({ es: "en linea", en: "online" })}`,
              ]
            }
          >
            <div className={styles.message}>
              <FaDiscord className={styles.discordIcon} aria-hidden="true" />
              <p>
                {t({
                  es: "Núcleo de reunion, organizacion, y discusion de temas relacionados a videojuegos y la comunidad.",
                  en: "Hub for meetups, organizing, and discussing topics revolving videogames and the community.",
                })}
              </p>
            </div>
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noreferrer"
              className={windowStyles.button}
            >
              {t({ es: "Unirse al servidor", en: "Join server" })}
            </a>
          </Window>
          <Window
            as="section"
            title={t({
              es: "Síguenos en Instagram",
              en: "Follow us on Instagram",
            })}
            titleAs="h2"
            bodyClassName={styles.card}
            status={[
              `${INSTAGRAM_FOLLOWERS} ${t({ es: "seguidores", en: "followers" })}`,
            ]}
          >
            <div className={styles.message}>
              <FaInstagram
                className={styles.instagramIcon}
                aria-hidden="true"
              />
              <p>
                {t({
                  es: "Sitio de difusión de comunicados. Danos follow para estar al pendiente de todos los eventos, juntadas, proyectos y más!",
                  en: "Broadcasting channel for communications. Follow us for events, meetups, community projects and more!",
                })}
              </p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className={windowStyles.button}
            >
              {t({ es: "Seguir", en: "Follow" })}
            </a>
          </Window>
        </div>
      </section>

      <UpcomingEvents />
      <FeaturedGame />
      <section className={styles.shelf}>
        <SectionHeader
          title={t({ es: "Lanzamientos recientes", en: "Recent releases" })}
          to="/games"
          linkLabel={t({ es: "Ver todos", en: "View all" })}
        />
        {/* Like a folder in Large Icons view */}
        <Window
          title={t({ es: "Juegos", en: "Games" })}
          bodyClassName={styles.shelfBody}
          status={[
            t({
              es: `${latest.length} de ${gameCount} juegos`,
              en: `${latest.length} of ${gameCount} games`,
            }),
          ]}
        >
          <GameGrid games={latest} className={styles.shelfGrid} />
        </Window>
      </section>
      <div className={`${styles.grid} ${styles.about}`}>
        <Window
          as="section"
          title={t({ es: "¿Quiénes somos?", en: "Who are we?" })}
          titleAs="h2"
          bodyClassName={styles.aboutBody}
        >
          <h3>
            {t({
              es: "Comunidad abierta de desarrolladores de videojuegos",
              en: "Open game developer community",
            })}
          </h3>
          <p>
            {t({
              es: "Somos una comunidad abierta a todos, no es exclusiva, se invita a unirse y participar a todos los interesados, ya sean profesionistas, de hobby, novatos o veteranos.",
              en: "Our community is open to all. No exclusivity. Anyone who is a professional, hobbyist, novice, veteran, or simply interested is welcome.",
            })}
          </p>
          <p>
            {t({
              es: "Todos somos game devs. No es necesario haber publicado, o estar en la industria para pertenecer a la comunidad.",
              en: "We are all game devs. It's not a requirement to have published, or to work in the industry to belong in the community.",
            })}
          </p>
        </Window>
        <Window
          as="section"
          title={t({ es: "¿Qué hacemos?", en: "What do we do?" })}
          titleAs="h2"
          bodyClassName={styles.aboutBody}
        >
          <dl className={styles.activities}>
            {ACTIVITIES.map(([name, text]) => (
              <div key={name.es}>
                <dt>{t(name)}</dt>
                <dd>{t(text)}</dd>
              </div>
            ))}
          </dl>
        </Window>
      </div>
    </div>
  );
}

export default Home;
