import { Link } from "react-router-dom";
import { gamesByDeveloper, getDevelopers } from "../../data/catalog";
import styles from "./Developers.module.css";
import SocialIcons from "../../components/SocialIcons";
import { useState, useMemo } from "react";
import ReportButton from "../../components/ReportButton";
import SignupCard from "../../components/SignupCard";
import ButtonGroup from "../../components/ButtonGroup";
import DevLogo from "../../components/DevLogo";
import Window from "../../components/Window";
import PageHeader, { HeaderControls } from "../../components/PageHeader";
import SearchBox, {
  matchesSearch,
  NoResults,
} from "../../components/SearchBox";
import GameListBox from "../../components/GameListBox";
import windowStyles from "../../components/Window.module.css";
import { FaDice, FaGamepad, FaSortAlphaDown } from "react-icons/fa";
import { t } from "../../i18n";
import { usePageMeta } from "../../meta";

const heading = { es: "Desarrolladores", en: "" };
const intro = {
  es: "Los estudios e individuos detrás de los juegos en Nuevo León.",
  en: "",
};

type SortMode = "random" | "alpha" | "games";

const developers = getDevelopers();
const randomOrder = [...developers].sort(() => Math.random() - 0.5);

function Developers() {
  usePageMeta({ title: t(heading), description: t(intro) });
  const [sort, setSort] = useState<SortMode>("random");
  const [query, setQuery] = useState("");

  const sorted = useMemo(() => {
    switch (sort) {
      case "random":
        return randomOrder;
      case "alpha":
        return [...developers].sort((a, b) => a.name.localeCompare(b.name));
      case "games":
        return [...developers].sort(
          (a, b) =>
            gamesByDeveloper(b.id).length - gamesByDeveloper(a.id).length,
        );
    }
  }, [sort]);
  const shown = sorted.filter((dev) => matchesSearch(query, dev.name));

  return (
    <div>
      <PageHeader title={t(heading)} aside={<SignupCard type="developer" />}>
        <p>{t(intro)}</p>
        <HeaderControls>
          <ButtonGroup
            label={t({ es: "Ordenar por:", en: "Sort by:" })}
            options={[
              ["random", t({ es: "Aleatorio", en: "Random" }), FaDice],
              ["alpha", t({ es: "Nombre", en: "Name" }), FaSortAlphaDown],
              ["games", t({ es: "Juegos", en: "Games" }), FaGamepad],
            ]}
            value={sort}
            onChange={setSort}
          />
          <SearchBox
            value={query}
            onChange={setQuery}
            placeholder={t({ es: "Nombre", en: "Name" })}
          />
        </HeaderControls>
      </PageHeader>

      {shown.length === 0 && (
        <NoResults>
          {t({
            es: "Ningún desarrollador coincide con la búsqueda.",
            en: "No developers match your search.",
          })}
        </NoResults>
      )}
      <div className={styles.list}>
        {shown.map((dev) => {
          const devGames = gamesByDeveloper(dev.id);

          return (
            <Window
              key={dev.id}
              title={<Link to={`/developers/${dev.id}`}>{dev.name}</Link>}
              label={dev.name}
              titleAs="h2"
              bodyClassName={styles.card}
            >
              {/* Laid out like a 98 Properties sheet: icon and name, an etched line,
                  label/value rows, the games list box, then the buttons */}
              <div className={styles.identity}>
                <Link
                  to={`/developers/${dev.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <DevLogo dev={dev} className={styles.logo} />
                </Link>
                <span className={styles.name}>{dev.name}</span>
              </div>
              <hr className={styles.separator} />
              {(dev.role || Object.keys(dev.links).length > 0) && (
                <dl className={styles.properties}>
                  {dev.role && (
                    <>
                      <dt>{t({ es: "Rol:", en: "Role:" })}</dt>
                      <dd>{t(dev.role)}</dd>
                    </>
                  )}
                  {Object.keys(dev.links).length > 0 && (
                    <>
                      <dt>{t({ es: "Redes:", en: "Links:" })}</dt>
                      <dd>
                        <SocialIcons links={dev.links} />
                      </dd>
                    </>
                  )}
                </dl>
              )}
              {devGames.length > 0 && <GameListBox games={devGames} compact />}
              <div className={styles.buttons}>
                <ReportButton type="developer" name={dev.name} slug={dev.id} />
                <Link
                  to={`/developers/${dev.id}`}
                  className={windowStyles.button}
                >
                  {t({ es: "Abrir", en: "Open" })}
                </Link>
              </div>
            </Window>
          );
        })}
      </div>
    </div>
  );
}

export default Developers;
