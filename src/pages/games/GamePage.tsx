import { useParams, Link } from "react-router-dom";
import { getGame, getGames } from "../../data/catalog";
import { formatRelease } from "../../data/common";
import styles from "./GamePage.module.css";
import detail from "../Detail.module.css";
import windowStyles from "../../components/Window.module.css";
import Window from "../../components/Window";
import SocialIcons from "../../components/SocialIcons";
import StoreIcons from "../../components/StoreIcons";
import ReportButton from "../../components/ReportButton";
import DevLogo from "../../components/DevLogo";
import GameGrid from "../../components/GameGrid";
import SectionHeader from "../../components/SectionHeader";
import { t } from "../../i18n";
import { usePageMeta } from "../../meta";

const notFound = { es: "Juego no encontrado", en: "" };

function GamePage() {
  const { slug } = useParams();
  const game = getGame(slug);
  usePageMeta(
    game
      ? {
          title: game.title,
          description: t(game.description),
          image: game.capsuleUrl ?? game.imageUrl,
        }
      : { title: t(notFound), noindex: true },
  );

  const back = (
    <Link to="/games" className={`${windowStyles.button} ${detail.back}`}>
      ← {t({ es: "Volver a juegos", en: "Back to games" })}
    </Link>
  );

  if (!game) {
    return (
      <div className={detail.notFound}>
        <h1>{t(notFound)}</h1>
        {back}
      </div>
    );
  }

  const relatedGames = getGames().filter(
    (g) =>
      g.id !== game.id &&
      g.developers.some((dev) => game.developers.some((d) => d.id === dev.id)),
  );

  return (
    <div className={detail.container}>
      {back}

      <Window
        title={game.title}
        titleAs="h1"
        large
        bodyClassName={detail.body}
        status={[
          formatRelease(game.release),
          game.developers.map((dev) => dev.name).join(", "),
        ]}
      >
        <img
          src={game.imageUrl}
          alt={game.title}
          className={`frame ${detail.picture}`}
        />
        <div className={detail.info}>
          <p>{t(game.description)}</p>
          <fieldset>
            <legend>
              {game.developers.length > 1
                ? t({ es: "Desarrolladores", en: "" })
                : t({ es: "Desarrollador", en: "" })}
            </legend>
            {game.developers.map((dev) => (
              <div key={dev.id} className={styles.devRow}>
                <Link to={`/developers/${dev.id}`} className={styles.devLink}>
                  <DevLogo
                    dev={dev}
                    className={styles.teamLogo}
                    initial={false}
                  />
                  {dev.name}
                </Link>
                <SocialIcons links={dev.links} />
              </div>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t({ es: "Disponible en", en: "" })}</legend>
            <StoreIcons store={game.store} />
          </fieldset>
          <ReportButton type="game" name={game.title} slug={game.id} />
        </div>
      </Window>

      {game.clip?.type === "youtube" && (
        <Window
          title={`${t({ es: "Tráiler", en: "Trailer" })}: ${game.title}`}
          bodyClassName={styles.clip}
        >
          <iframe
            className={styles.clipVideo}
            src={game.clip.url.replace("?autoplay=1&mute=1", "?mute=1")}
            allow="fullscreen"
            allowFullScreen
          />
        </Window>
      )}

      {relatedGames.length > 0 && (
        <section className={styles.related}>
          <SectionHeader
            title={t({ es: "Más juegos de este desarrollador", en: "" })}
          />
          <GameGrid games={relatedGames} />
        </section>
      )}

      <p className={styles.seal}>
        <img src="/support/regioSeal-192.png" alt="" loading="lazy" />
        {t({ es: "Hecho en Nuevo León", en: "Made in Nuevo León" })}
      </p>
    </div>
  );
}

export default GamePage;
