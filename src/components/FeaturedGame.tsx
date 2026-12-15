import { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import { getFeaturedGame } from "../data/catalog";
import { formatRelease } from "../data/common";
import { t } from "../i18n";
import SectionHeader from "./SectionHeader";
import StoreIcons, { storeIcons } from "./StoreIcons";
import Menu, { type MenuItem } from "./Menu";
import styles from "./FeaturedGame.module.css";
import Window from "./Window";
import windowStyles from "./Window.module.css";

const game = getFeaturedGame();

function FeaturedGame() {
  // The trailer only loads once the visitor asks for it
  const [playing, setPlaying] = useState(false);
  const clip = game.clip?.type === "youtube" ? game.clip : undefined;
  const cover = (
    <img
      src={game.capsuleUrl ?? game.imageUrl}
      alt=""
      className={styles.image}
    />
  );

  const page = `/games/${game.id}`;
  const stores = Object.entries(game.store) as [
    keyof typeof storeIcons,
    string,
  ][];

  // Menu bar like the media player window on the meetup 013 poster
  const fileMenu: MenuItem[] = [
    {
      to: page,
      label: t({ es: "Abrir página del juego", en: "Open game page" }),
    },
    ...stores.map(([key, href]) => ({
      href,
      label: t({ es: "Abrir en ", en: "Open on " }) + storeIcons[key][0],
    })),
  ];
  const viewMenu: MenuItem[] = [
    ...(clip
      ? [
          {
            onSelect: () => setPlaying(true),
            label: t({ es: "Tráiler", en: "Trailer" }),
          },
        ]
      : []),
    { to: "/games", label: t({ es: "Todos los juegos", en: "All games" }) },
  ];
  const helpMenu: MenuItem[] = game.developers.map((dev) => ({
    to: `/developers/${dev.id}`,
    label: t({ es: "Acerca de ", en: "About " }) + dev.name,
  }));

  return (
    <section className={styles.section}>
      <SectionHeader
        title={t({ es: "Juego destacado", en: "Featured game" })}
        to="/games"
        linkLabel={t({ es: "Ver todos", en: "View all" })}
      />
      <Window
        title={<Link to={page}>{game.title}</Link>}
        label={game.title}
        titleAs="h3"
        stacked
        menu={
          <>
            <Menu label={t({ es: "Archivo", en: "File" })} items={fileMenu} />
            <Menu label={t({ es: "Ver", en: "View" })} items={viewMenu} />
            <Menu label={t({ es: "Ayuda", en: "Help" })} items={helpMenu} />
          </>
        }
        bodyClassName={styles.card}
      >
        <div className={styles.media}>
          {!clip ? (
            <Link to={`/games/${game.id}`} tabIndex={-1} aria-hidden="true">
              {cover}
            </Link>
          ) : playing ? (
            <iframe
              className={styles.clip}
              // started by a click, so it can play with sound
              src={clip.url.replace("&mute=1", "")}
              title={game.title}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              className={styles.play}
              onClick={() => setPlaying(true)}
              aria-label={t({ es: "Ver tráiler", en: "" })}
            >
              {cover}
              <span className={styles.playIcon} aria-hidden="true">
                <FaPlay />
              </span>
            </button>
          )}
        </div>
        <div className={styles.info}>
          <span className={styles.release}>{formatRelease(game.release)}</span>
          <span className={styles.devs}>
            {game.developers.map((d) => d.name).join(" · ")}
          </span>
          <p className={styles.description}>{t(game.description)}</p>
          <StoreIcons store={game.store} />
          <Link
            to={`/games/${game.id}`}
            className={`${windowStyles.button} ${styles.button}`}
          >
            {t({ es: "Ver juego", en: "View game" })}
          </Link>
        </div>
      </Window>
    </section>
  );
}

export default FeaturedGame;
