import { useState, useMemo } from "react";
import { getGames } from "../../data/catalog";
import { type ReleaseDate, formatRelease } from "../../data/common";
import styles from "./List.module.css";
import { Link } from "react-router-dom";
import SocialIcons from "../../components/SocialIcons";
import StoreIcons from "../../components/StoreIcons";
import ReportButton from "../../components/ReportButton";
import SignupButton from "../../components/SignupButton";
import ButtonGroup from "../../components/ButtonGroup";
import DevLogo from "../../components/DevLogo";
import GameCover from "../../components/GameCover";
import Window from "../../components/Window";
import { t } from "../../i18n";
import { usePageMeta } from "../../meta";

// Sortable "YYYY-MM-DD"-style key; vaguer releases sort after exact dates in the same period
function getReleaseOrder(release: ReleaseDate): string {
  switch (release.type) {
    case "date":
      return release.value;
    case "quarter": {
      const [q, year] = release.value.split(" ");
      const endMonth = String(Number(q.slice(1)) * 3).padStart(2, "0");
      return `${year}-${endMonth}-99`;
    }
    case "year":
      return `${release.value}-99`;
    case "tbd":
      return "9999";
  }
}

const heading = { es: "Juegos de la Comunidad", en: "Games by the community" };
const intro = {
  es: "Colección de Videojuegos hechos en Nuevo León",
  en: "Collection of games made in Nuevo León",
};

type SortMode = "random" | "title" | "release";

type ViewMode = "compact" | "poster";

const games = getGames();
const randomOrder = [...games].sort(() => Math.random() - 0.5);

function savedView(): ViewMode {
  try {
    return localStorage.getItem("gamesView") === "poster"
      ? "poster"
      : "compact";
  } catch {
    return "compact";
  }
}

function List() {
  usePageMeta({ title: t(heading), description: t(intro) });
  const [sort, setSort] = useState<SortMode>("random");
  const [view, setViewState] = useState<ViewMode>(savedView);

  function setView(mode: ViewMode) {
    setViewState(mode);
    try {
      localStorage.setItem("gamesView", mode);
    } catch {
      // storage unavailable; the choice just won't be remembered
    }
  }

  const sorted = useMemo(() => {
    switch (sort) {
      case "random":
        return randomOrder;
      case "title":
        return [...games].sort((a, b) => a.title.localeCompare(b.title));
      case "release":
        return [...games].sort((a, b) =>
          getReleaseOrder(a.release).localeCompare(getReleaseOrder(b.release)),
        );
    }
  }, [sort]);

  return (
    <div>
      <section className="intro">
        <h1>{t(heading)}</h1>
        <p>{t(intro)}</p>
        <p>
          {t({ es: "Para agregar tu proyecto,", en: "To add your project," })}{" "}
          <SignupButton
            type="game"
            label={t({ es: "llena este formulario", en: "fill out this form" })}
          />
        </p>
        <div className={styles.controls}>
          <ButtonGroup
            label={t({ es: "Ordenar por:", en: "Sort by:" })}
            options={[
              ["random", t({ es: "Aleatorio", en: "Random" })],
              ["title", t({ es: "Título", en: "Title" })],
              ["release", t({ es: "Fecha", en: "Date" })],
            ]}
            value={sort}
            onChange={setSort}
          />
          <ButtonGroup
            label={t({ es: "Vista:", en: "View" })}
            options={[
              ["compact", t({ es: "Compacta", en: "Compact" })],
              ["poster", t({ es: "Póster", en: "Poster" })],
            ]}
            value={view}
            onChange={setView}
          />
        </div>
      </section>

      <div
        className={`${styles.list} ${view === "compact" ? styles.compact : ""}`}
      >
        {sorted.map((game, index) => {
          const link = `/games/${game.id}`;
          const image = (
            <Link to={link} className={styles.imageWrap}>
              {view === "compact" ? (
                <GameCover game={game} />
              ) : (
                <img
                  src={game.imageUrl}
                  alt={game.title}
                  className={styles.image}
                />
              )}
            </Link>
          );
          const details = (
            <>
              <div className={styles.meta}>
                <span>{formatRelease(game.release)}</span>
                <StoreIcons store={game.store} />
              </div>
              <p>{t(game.description)}</p>
              <div className={styles.footer}>
                <div className={styles.devs}>
                  {game.developers.slice(0, 5).map((dev) => (
                    <Link
                      key={dev.id}
                      to={`/developers/${dev.id}`}
                      className={styles.devLink}
                    >
                      <DevLogo
                        dev={dev}
                        className={styles.teamLogo}
                        initial={false}
                      />
                      {dev.name}
                    </Link>
                  ))}
                  <SocialIcons links={game.developers[0].links} />
                </div>
                <ReportButton type="game" name={game.title} slug={game.id} />
              </div>
            </>
          );

          // Compact: one window per game, the title in its title bar
          return view === "compact" ? (
            <Window
              key={game.id}
              title={<Link to={link}>{game.title}</Link>}
              label={game.title}
              titleAs="h3"
              bodyClassName={styles.card}
            >
              {image}
              <div className={styles.info}>{details}</div>
            </Window>
          ) : (
            <div
              key={game.id}
              className={`${styles.card} ${index % 2 !== 0 ? styles.reverse : ""}`}
            >
              {image}
              <div className={styles.info}>
                <Link to={link} className={styles.titleLink}>
                  <h3>{game.title}</h3>
                </Link>
                {details}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default List;
