import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { FaDiscord, FaInstagram } from "react-icons/fa";
import { FaBluesky } from "react-icons/fa6";
import { BLUESKY_URL, DISCORD_INVITE, INSTAGRAM_URL } from "../data/socials";
import { locale, t } from "../i18n";
import { flyCaption, useDesktop } from "./Desktop";
import { links } from "./Header";
import Menu, { type MenuItem } from "./Menu";
import styles from "./Taskbar.module.css";

const HEIGHT = "30px";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(timer);
  }, []);
  return now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

// Bottom bar that only appears once someone presses a window's title-bar button.
// Minimized windows get a button here that brings them back.
function Taskbar() {
  const { windows, setState, awake } = useDesktop();
  const time = useClock();

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--taskbar-height",
      awake ? HEIGHT : "0px",
    );
  }, [awake]);

  if (!awake) return null;

  const tasks = Object.entries(windows).filter(
    ([, w]) => w.state === "minimized",
  );

  const items: MenuItem[] = [
    ...links.map(([to, label]) => ({ to, label })),
    "separator",
    {
      href: DISCORD_INVITE,
      label: (
        <>
          <FaDiscord /> Discord
        </>
      ),
    },
    {
      href: INSTAGRAM_URL,
      label: (
        <>
          <FaInstagram /> Instagram
        </>
      ),
    },
    {
      href: BLUESKY_URL,
      label: (
        <>
          <FaBluesky /> Bluesky
        </>
      ),
    },
  ];
  return (
    <div className={`win98 ${styles.taskbar}`} style={{ height: HEIGHT }}>
      <Menu
        label={
          <>
            <img src="/encontrol_logo.jpg" alt="" />
            {t({ es: "Inicio", en: "Start" })}
          </>
        }
        placement="above"
        buttonClassName={styles.start}
        side="EnControl"
        items={items}
      />
      <div className={styles.tasks}>
        {tasks.map(([id, w]) => (
          <button
            key={id}
            data-task={id}
            className={styles.task}
            onClick={(e) => {
              const from = e.currentTarget.getBoundingClientRect();
              // render now, so the window is back in place to fly to
              flushSync(() => setState(id, w.label, "normal"));
              const win = document.getElementById(id);
              win?.scrollIntoView({ block: "center", behavior: "instant" });
              const bar = win?.querySelector(".title-bar");
              if (bar) flyCaption(bar, from, bar.getBoundingClientRect());
            }}
          >
            {w.label}
          </button>
        ))}
      </div>
      <div className={`status-field-border ${styles.tray}`}>
        <a
          href={DISCORD_INVITE}
          target="_blank"
          rel="noreferrer"
          aria-label="Discord"
        >
          <FaDiscord />
        </a>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href={BLUESKY_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Bluesky"
        >
          <FaBluesky />
        </a>
        <span>{time}</span>
      </div>
    </div>
  );
}

export default Taskbar;
