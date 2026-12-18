import { Link } from "react-router-dom";
import { members } from "../data/team";
import styles from "./About.module.css";
import { t } from "../i18n";
import { usePageMeta } from "../meta";
import Window from "../components/Window";
import PageHeader from "../components/PageHeader";
import SectionHeader from "../components/SectionHeader";

const heading = { es: "Nosotros", en: "" };

function About() {
  usePageMeta({ title: t(heading) });
  return (
    <div>
      <PageHeader title={t(heading)}>
        <h2>¿Dónde nace EnControl?</h2>
        <p>
          Nace cuando se hace la pregunta: “¿Cómo está el desarrollo de juegos
          en Nuevo León?” Se trata, entonces, de juntar a los que están
          interesados a participar en la industria, los que ya están dentro de
          la industria, y crear un espacio donde se pueda tener presencia de la
          “escena regia” Con esto, compartimos oportunidades, conocimientos y
          visibilidad, las cuales son vitales para el crecimiento individual y
          de la región .
        </p>

        <h2>Metas de EnControl</h2>
        <p>
          Elevar la comunidad gamedev regia. Crear un estilo de catálogo de
          personas especializadas. Entonces por ej. Si necesitas alguien de
          modelaje, audio, o arte tradiciona l, ya tienes un listado de personas
          locales con referencias .Invitar a la participación de eventos Dar
          seguimiento a proyectos e iniciativas
        </p>
      </PageHeader>

      <section className={styles.team}>
        <SectionHeader title="El Equipo" />
        <div className={styles.grid}>
          {members.map((member) => (
            <Link
              key={member.id}
              to={`/about/${member.user}`}
              className={styles.back}
            >
              <Window
                title={member.name}
                titleAs="h3"
                bodyClassName={styles.card}
              >
                <p>{member.user}</p>
                <img src={member.image} alt={member.name} />
              </Window>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
