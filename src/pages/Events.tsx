import { useEffect, useRef, useState } from "react";
import UpcomingEvents, { PAST_EVENTS_ID } from "../components/UpcomingEvents";
import {
  events,
  isPast,
  formatEventDate,
  formatLocation,
} from "../data/events";
import styles from "./Events.module.css";
import ButtonGroup from "../components/ButtonGroup";
import Window from "../components/Window";
import PageHeader from "../components/PageHeader";
import SectionHeader from "../components/SectionHeader";
import { t } from "../i18n";
import { usePageMeta } from "../meta";

const heading = { es: "Eventos", en: "" };
const intro = {
  es: "Juntadas, meetups y más de la comunidad EnControl.",
  en: "",
};

const pastEvents = events.filter(isPast);

// Counts how many timeline cards the middle of the viewport has scrolled past
function useTimelineProgress(order: string) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      setReached(
        cardRefs.current.filter((card) => {
          if (!card) return false;
          const { top, height } = card.getBoundingClientRect();
          return top + height / 2 <= middle;
        }).length,
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [order]);

  return { cardRefs, reached };
}

function Events() {
  usePageMeta({ title: t(heading), description: t(intro) });
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const { cardRefs, reached } = useTimelineProgress(order);

  const past = [...pastEvents].sort((a, b) => {
    const diff = a.date.localeCompare(b.date);
    return order === "asc" ? diff : -diff;
  });

  return (
    <div>
      <PageHeader title={t(heading)}>
        <p>{t(intro)}</p>
      </PageHeader>
      <UpcomingEvents />
      <Window
        as="section"
        title="¿Por qué asistir a eventos?"
        titleAs="h2"
        className={styles.why}
        bodyClassName={styles.whyBody}
      >
        <p>
          Puedes ganar exposición para ti, tu projecto/juego/portafolio. Haces
          networking. Encuentras recursos, herramientas, ayuda, feedback e
          insipración constante para tu proyecto. Conoces a tu comunidad, haces
          amistades y entablas diálogo con gente similar, entras a un espacio
          seguro con personas de tu círculo, y conoces a todo tipo gente.
          Crecimiento propio e iniciativa. Es completamente gratuito. EnControl
          se empeña en ofrecer una experiencia completamente gratuita y
          herramientas abiertas para una experiencia lo más amigable y accesible
          posible.
        </p>
      </Window>

      <section id={PAST_EVENTS_ID} className={styles.pastSection}>
        <SectionHeader title="Eventos Pasados" />
        <ButtonGroup
          label="Ordenar por:"
          options={[
            ["desc", "Más recientes"],
            ["asc", "Más antiguos"],
          ]}
          value={order}
          onChange={setOrder}
        />
        <div className={styles.list}>
          {past.map((event, index) => (
            <div
              key={event.title}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`${styles.card} ${index % 2 !== 0 ? styles.reverse : ""}`}
            >
              <span
                className={`${styles.dot} ${index < reached ? styles.reached : ""}`}
                aria-hidden="true"
              />
              {event.imageUrl && (
                <div className={styles.imageWrap}>
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className={`frame ${styles.cardImage}`}
                  />
                </div>
              )}
              <Window
                title={event.title}
                titleAs="h3"
                className={styles.cardInfo}
                bodyClassName={styles.cardBody}
                status={[
                  formatEventDate(event),
                  formatLocation(event.location),
                ]}
              >
                <p>{event.recap ?? event.description}</p>
              </Window>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Events;
