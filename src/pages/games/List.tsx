import { useState, useMemo } from "react";
import { getGames } from "../../data/catalog";
import { formatRelease, getReleaseOrder } from "../../data/common";
import styles from "./List.module.css";
import { Link, useSearchParams } from "react-router-dom";
import SocialIcons from "../../components/SocialIcons";
import StoreIcons from "../../components/StoreIcons";
import ReportButton from "../../components/ReportButton";
import SignupCard from "../../components/SignupCard";
import ButtonGroup from "../../components/ButtonGroup";
import DevLogo from "../../components/DevLogo";
import GameCover from "../../components/GameCover";
import Window from "../../components/Window";
import PageHeader, { HeaderControls } from "../../components/PageHeader";
import SearchBox, {
  matchesSearch,
  NoResults,
} from "../../components/SearchBox";
import {
  FaCalendarAlt,
  FaDice,
  FaGlobeAmericas,
  FaSortAlphaDown,
  FaSteam,
  FaTh,
  FaThList,
} from "react-icons/fa";
import { t } from "../../i18n";
import { usePageMeta } from "../../meta";

const heading = { es: "Juegos de la Comunidad", en: "Games by the community" };
const intro = {
  es: "Colección de Videojuegos hechos en Nuevo León",
  en: "Collection of games made in Nuevo León",
};

type SortMode = "random" | "title" | "release";

type ViewMode = "compact" | "poster";

type StoreFilter = "all" | "steam";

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
  const [query, setQuery] = useState("");
  // Kept in the address (?store=steam) so a Steam-only list can be shared, e.g. during festivals
  const [params, setParams] = useSearchParams();
  const store: StoreFilter = params.get("store") === "steam" ? "steam" : "all";

  function setStore(filter: StoreFilter) {
    setParams(filter === "all" ? {} : { store: filter }, { replace: true });
  }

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
  // by title or developer name
  const shown = sorted.filter(
    (game) =>
      (store === "all" || game.store.steam) &&
      matchesSearch(query, game.title, ...game.developers.map((d) => d.name)),
  );

  return (
    <div>
      <PageHeader title={t(heading)} aside={<SignupCard type="game" />}>
        <p>{t(intro)}</p>
        <HeaderControls>
          <ButtonGroup
            label={t({ es: "Ordenar por:", en: "Sort by:" })}
            options={[
              ["random", t({ es: "Aleatorio", en: "Random" }), FaDice],
              ["title", t({ es: "Título", en: "Title" }), FaSortAlphaDown],
              ["release", t({ es: "Fecha", en: "Date" }), FaCalendarAlt],
            ]}
            value={sort}
            onChange={setSort}
          />
          <SearchBox
            value={query}
            onChange={setQuery}
            placeholder={t({
              es: "Título o desarrollador",
              en: "Title or developer",
            })}
          />
        </HeaderControls>
      </PageHeader>

      {/* Which games and how they're shown, in a toolbar strip over the list, so the
          header window keeps just sorting and search */}
      <div className={styles.toolbar}>
        <ButtonGroup
          label={t({ es: "Tienda:", en: "Store:" })}
          options={[
            ["all", t({ es: "Todas", en: "All" }), FaGlobeAmericas],
            ["steam", "Steam", FaSteam],
          ]}
          value={store}
          onChange={setStore}
        />
        <ButtonGroup
          label={t({ es: "Vista:", en: "View:" })}
          options={[
            ["compact", t({ es: "Compacta", en: "Compact" }), FaThList],
            ["poster", t({ es: "Póster", en: "Poster" }), FaTh],
          ]}
          value={view}
          onChange={setView}
        />
      </div>

      <div
        className={`${styles.list} ${view === "compact" ? styles.compact : ""}`}
      >
        {shown.length === 0 && (
          <NoResults>
            {t({
              es: "Ningún juego coincide con la búsqueda.",
              en: "No games match your search.",
            })}
          </NoResults>
        )}
        {shown.map((game, index) => {
          const link = `/games/${game.id}`;
          const image = (
            <Link to={link} className={styles.imageWrap}>
              {view === "compact" ? (
                <GameCover game={game} />
              ) : (
                <img
                  src={game.imageUrl}
                  alt={game.title}
                  className={`frame ${styles.image}`}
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

          // One window per game, the title in its title bar. Poster view lays the
          // body out wide, the big cover on alternating sides.
          return (
            <Window
              key={game.id}
              title={<Link to={link}>{game.title}</Link>}
              label={game.title}
              titleAs="h2"
              bodyClassName={`${styles.card} ${view === "poster" && index % 2 !== 0 ? styles.reverse : ""}`}
            >
              {image}
              <div className={styles.info}>{details}</div>
            </Window>
          );
        })}
      </div>
    </div>
  );
}

export default List;
