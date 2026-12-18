import { FaGamepad, FaUserPlus } from "react-icons/fa";
import { t } from "../i18n";
import SignupButton from "./SignupButton";
import Window from "./Window";
import styles from "./SignupCard.module.css";

const text = {
  game: {
    title: { es: "Agregar un juego", en: "Add a game" },
    ask: {
      es: "¿Hiciste un juego en Nuevo León? Súmalo al catálogo.",
      en: "Made a game in Nuevo León? Add it to the catalog.",
    },
    button: { es: "Agregar juego", en: "Add game" },
  },
  developer: {
    title: { es: "Agregar desarrollador", en: "Add a developer" },
    ask: {
      es: "¿Haces juegos en Nuevo León? Apuntate aquí.",
      en: "Making games in Nuevo León? Sign up here.",
    },
    button: { es: "Agregar", en: "Add" },
  },
};

// The invitation to sign up, in its own small window: an icon, one question and
// the dialog's default button, so it stands apart from the page's other controls
function SignupCard({ type }: { type: "game" | "developer" }) {
  const copy = text[type];
  const Icon = type === "game" ? FaGamepad : FaUserPlus;
  return (
    <Window title={t(copy.title)} bodyClassName={styles.body}>
      <div className={styles.message}>
        <Icon className={styles.icon} aria-hidden="true" />
        <p>{t(copy.ask)}</p>
      </div>
      <SignupButton type={type} label={t(copy.button)} />
    </Window>
  );
}

export default SignupCard;
