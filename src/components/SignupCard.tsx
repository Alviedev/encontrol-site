import { useId, useRef, type ToggleEvent } from "react";
import { FaGamepad, FaUserPlus } from "react-icons/fa";
import { t } from "../i18n";
import SignupButton from "./SignupButton";
import Window from "./Window";
import windowStyles from "./Window.module.css";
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

const INDIES_URL = "https://indi-es.com/estudios";

// "?" button with a yellow 98 tooltip pointing people from elsewhere to INDI-ES's list.
// A popover (not a hover title) so the link can be clicked, also on phones.
function OutsideTip() {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);

  // A popover sits on top of everything, so place it under its button by hand
  function place(e: ToggleEvent<HTMLDivElement>) {
    if (e.newState !== "open" || !button.current) return;
    const rect = button.current.getBoundingClientRect();
    e.currentTarget.style.top = `${rect.bottom + 4}px`;
    e.currentTarget.style.right = `${document.documentElement.clientWidth - rect.right}px`;
  }

  return (
    <>
      <button
        ref={button}
        className={windowStyles.button}
        popoverTarget={id}
        aria-label={t({ es: "¿No eres de Nuevo León?", en: "Not from Nuevo León?" })}
      >
        ?
      </button>
      <div id={id} popover="auto" className={styles.tip} onBeforeToggle={place}>
        {t({
          es: "¿No eres de Nuevo León? Considera agregarte a la lista de INDI-ES: ",
          en: "Not from Nuevo León? Consider adding yourself to INDI-ES's list: ",
        })}
        <a href={INDIES_URL} target="_blank" rel="noreferrer">
          indi-es.com/estudios
        </a>
      </div>
    </>
  );
}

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
      <div className={styles.buttons}>
        <OutsideTip />
        <SignupButton type={type} label={t(copy.button)} />
      </div>
    </Window>
  );
}

export default SignupCard;
