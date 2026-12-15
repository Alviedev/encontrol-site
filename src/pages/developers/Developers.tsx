import { Link } from "react-router-dom";
import { gamesByDeveloper, getDevelopers } from "../../data/catalog";
import styles from "./Developers.module.css";
import SocialIcons from "../../components/SocialIcons";
import { useState, useMemo } from "react";
import ReportButton from "../../components/ReportButton";
import SignupButton from "../../components/SignupButton";
import ButtonGroup from "../../components/ButtonGroup";
import DevLogo from "../../components/DevLogo";
import Window from "../../components/Window";
import { FaGamepad } from "react-icons/fa";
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

  return (
    <div>
      <section className="intro">
        <h1>{t(heading)}</h1>
        <p>{t(intro)}</p>
        <p>
          Para agregarte o tu equipo,{" "}
          <SignupButton type="developer" label="llena este formulario" />
        </p>
        <ButtonGroup
          label="Ordenar por:"
          options={[
            ["random", "Aleatorio"],
            ["alpha", "Nombre"],
            ["games", "Juegos"],
          ]}
          value={sort}
          onChange={setSort}
        />
      </section>

      <div className={styles.list}>
        {sorted.map((dev) => {
          const devGames = gamesByDeveloper(dev.id);

          return (
            <Window
              key={dev.id}
              title={<Link to={`/developers/${dev.id}`}>{dev.name}</Link>}
              label={dev.name}
              titleAs="h2"
              bodyClassName={styles.card}
            >
              <div className={styles.header}>
                <Link
                  to={`/developers/${dev.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <DevLogo dev={dev} className={styles.logo} />
                </Link>
                <SocialIcons links={dev.links} />
                <div className={styles.report}>
                  <ReportButton
                    type="developer"
                    name={dev.name}
                    slug={dev.id}
                  />
                </div>
              </div>
              {devGames.length > 0 && (
                <div className={styles.gameList}>
                  {devGames.map((g) => (
                    <Link
                      key={g.id}
                      to={`/games/${g.id}`}
                      className={styles.gameLink}
                    >
                      {g.iconUrl ? (
                        <img
                          src={g.iconUrl}
                          alt=""
                          className={styles.gameIcon}
                        />
                      ) : (
                        <FaGamepad className={styles.gameIcon} />
                      )}
                      {g.title}
                    </Link>
                  ))}
                </div>
              )}
            </Window>
          );
        })}
      </div>
    </div>
  );
}

export default Developers;
