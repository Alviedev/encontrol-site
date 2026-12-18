import { MEETUP_EVERY_MONTHS, nextMeetup } from "../data/events";
import { formatDate } from "../data/common";
import { locale, t } from "../i18n";
import Window from "./Window";
import styles from "./NextMeetup.module.css";

// "Copying files..." style progress bar counting down to the next meetup
function NextMeetup() {
  const next = nextMeetup();
  if (!next) return null;

  const when = next.next
    ? formatDate(next.next.date)
    : t({ es: "Aprox. ", en: "Around " }) +
      next.date.toLocaleDateString(locale, { month: "long", year: "numeric" });

  // Counted in weeks, not days, so an estimated date doesn't read as a set one
  const weeksLeft = Math.ceil(next.daysLeft / 7);
  const left =
    next.daysLeft === 0 && next.exact
      ? t({ es: "¡Es hoy!", en: "It's today!" })
      : next.daysLeft === 1 && next.exact
        ? t({ es: "¡Es mañana!", en: "It's tomorrow!" })
        : weeksLeft > 1
          ? t({
              es: `Faltan ~${weeksLeft} semanas`,
              en: `~${weeksLeft} weeks left`,
            })
          : weeksLeft === 1
            ? t({ es: "Falta ~1 semana", en: "~1 week left" })
            : t({
                es: "¡Ya casi! Pendientes del Instagram",
                en: "Any day now! Watch our Instagram",
              });

  return (
    <Window
      title={t({ es: "Próximo meetup", en: "Next meetup" })}
      titleAs="h3"
      bodyClassName={styles.body}
      status={[
        t({ es: "Último: ", en: "Last: " }) + next.last.title,
        t({
          es: `Cada ~${MEETUP_EVERY_MONTHS} meses`,
          en: `Every ~${MEETUP_EVERY_MONTHS} months`,
        }),
      ]}
    >
      <p className={styles.label}>
        {t({
          es: "Tiempo para el próximo meetup:",
          en: "Time until next meetup:",
        })}
      </p>
      <div
        className="progress-indicator segmented"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(next.progress * 100)}
      >
        <span
          className="progress-indicator-bar"
          style={{ width: `${next.progress * 100}%` }}
        />
      </div>
      <p className={styles.when}>
        <strong>{next.next?.title ?? when}</strong>
        {next.next && <> · {when}</>} · {left}
      </p>
    </Window>
  );
}

export default NextMeetup;
