import { useLocation } from "react-router-dom";
import {
  events,
  isPast,
  formatEventDate,
  formatLocation,
} from "../data/events";
import styles from "./UpcomingEvents.module.css";
import SectionHeader from "./SectionHeader";
import Window from "./Window";
import windowStyles from "./Window.module.css";
import { t } from "../i18n";
import NextMeetup from "./NextMeetup";

const upcoming = events.filter((e) => !isPast(e));

export const PAST_EVENTS_ID = "past-events";

function UpcomingEvents() {
  const onEventsPage = useLocation().pathname === "/events";

  return (
    <section className={styles.section}>
      <SectionHeader
        title={t({
          es: "Próximos Eventos",
          en: "Upcoming Events",
        })}
        to={onEventsPage ? `#${PAST_EVENTS_ID}` : "/events"}
        linkLabel={
          onEventsPage
            ? t({ es: "Ver pasados", en: "See past events" })
            : t({ es: "Ver todos", en: "View all" })
        }
        onLinkClick={
          onEventsPage
            ? (e) => {
                e.preventDefault();
                document
                  .getElementById(PAST_EVENTS_ID)
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            : undefined
        }
      />
      <NextMeetup />
      {upcoming.length > 0 && (
        <div className={styles.grid}>
          {upcoming.map((event) => (
            <Window
              key={event.title}
              title={event.title}
              titleAs="h3"
              bodyClassName={styles.card}
            >
              {event.imageUrl && (
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className={styles.image}
                />
              )}
              <div className={styles.info}>
                <span className={styles.date}>{formatEventDate(event)}</span>
                <span className={styles.location}>
                  {formatLocation(event.location)}
                </span>
                <p>{event.description}</p>
                {event.registerUrl && (
                  <a
                    href={event.registerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`${windowStyles.button} ${styles.button}`}
                  >
                    {t({
                      es: "Regístrate",
                      en: "Sign up",
                    })}
                  </a>
                )}
              </div>
            </Window>
          ))}
        </div>
      )}
    </section>
  );
}

export default UpcomingEvents;
