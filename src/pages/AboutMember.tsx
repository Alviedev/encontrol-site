import { useParams, Link } from "react-router-dom";
import detail from "./Detail.module.css";
import windowStyles from "../components/Window.module.css";
import { members } from "../data/team";
import SocialIcons from "../components/SocialIcons";
import { usePageMeta } from "../meta";
import Window from "../components/Window";
import { t } from "../i18n";

const NOT_FOUND = "Miembro no encontrado";

function AboutMember() {
  const { user } = useParams();
  const member = members.find((m) => m.user === user);
  usePageMeta(
    member
      ? {
          title: member.name,
          description: member.description,
          image: member.image,
        }
      : { title: NOT_FOUND, noindex: true },
  );

  const back = (
    <Link to="/about" className={`${windowStyles.button} ${detail.back}`}>
      ← {t({ es: "Volver a Nosotros", en: "Back to Us" })}
    </Link>
  );

  if (!member) {
    return (
      <div className={detail.notFound}>
        <h1>{NOT_FOUND}</h1>
        {back}
      </div>
    );
  }

  return (
    <div className={detail.container}>
      {back}

      <Window
        title={member.name}
        titleAs="h1"
        large
        bodyClassName={detail.body}
      >
        <img src={member.image} alt={member.name} className={`frame ${detail.picture}`} />
        <div className={detail.info}>
          <p>{member.description}</p>
          {member.links && (
            <fieldset>
              <legend>Links</legend>
              <SocialIcons links={member.links} />
            </fieldset>
          )}
        </div>
      </Window>
    </div>
  );
}

export default AboutMember;
