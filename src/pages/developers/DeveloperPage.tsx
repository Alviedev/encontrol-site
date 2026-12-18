import { useParams, Link } from "react-router-dom";
import { gamesByDeveloper, getDeveloper } from "../../data/catalog";
import styles from "./DeveloperPage.module.css";
import detail from "../Detail.module.css";
import windowStyles from "../../components/Window.module.css";
import Window from "../../components/Window";
import SocialIcons from "../../components/SocialIcons";
import ReportButton from "../../components/ReportButton";
import DevLogo from "../../components/DevLogo";
import GameListBox from "../../components/GameListBox";
import { t } from "../../i18n";
import { usePageMeta } from "../../meta";

const NOT_FOUND = "Desarrollador no encontrado";

function DeveloperPage() {
  const { slug } = useParams();
  const dev = getDeveloper(slug);
  usePageMeta(
    dev
      ? { title: dev.name, description: dev.bio, image: dev.logoUrl }
      : { title: NOT_FOUND, noindex: true },
  );

  const back = (
    <Link to="/developers" className={`${windowStyles.button} ${detail.back}`}>
      ← {t({ es: "Volver a desarrolladores", en: "Back to developers" })}
    </Link>
  );

  if (!dev) {
    return (
      <div className={detail.notFound}>
        <h1>{NOT_FOUND}</h1>
        {back}
      </div>
    );
  }

  const devGames = gamesByDeveloper(dev.id);

  return (
    <div className={detail.container}>
      {back}

      <Window
        title={dev.name}
        titleAs="h1"
        large
        bodyClassName={detail.body}
        status={[
          devGames.length === 1
            ? t({ es: "1 juego", en: "1 game" })
            : t({
                es: `${devGames.length} juegos`,
                en: `${devGames.length} games`,
              }),
        ]}
      >
        <DevLogo dev={dev} className={`${detail.picture} ${styles.logo}`} />
        <div className={detail.info}>
          {dev.role && (
            <p>
              <strong>{t(dev.role)}</strong>
            </p>
          )}
          {dev.bio && <p>{dev.bio}</p>}
          <SocialIcons links={dev.links} />
          {devGames.length > 0 && (
            <fieldset>
              <legend>
                {t({ es: "Juegos", en: "Games" })} ({devGames.length})
              </legend>
              <GameListBox games={devGames} />
            </fieldset>
          )}
          <ReportButton type="developer" name={dev.name} slug={dev.id} />
        </div>
      </Window>
    </div>
  );
}

export default DeveloperPage;
