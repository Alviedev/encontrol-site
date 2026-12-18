import { useEffect, useId, type ElementType, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { t } from "../i18n";
import {
  flyCaption,
  taskButton,
  useDesktop,
  type WindowState,
} from "./Desktop";
import styles from "./Window.module.css";

// Old-desktop window, like the ones on the meetup posters. Frame, title bar, buttons and
// status bar come from 98.css. Minimize hides the window and the taskbar shows up to
// bring it back; maximize and close press but do nothing (dialogs' close does work).
function Window({
  title,
  label = typeof title === "string" ? title : "",
  titleAs: Title = "span",
  as: Tag = "div",
  stacked = false,
  large = false,
  menu,
  onClose,
  className = "",
  bodyClassName = "",
  status,
  children,
}: {
  title: ReactNode;
  label?: string; // plain-text title for the taskbar, when `title` is a link
  titleAs?: ElementType; // heading level, when the title is the heading of the box
  as?: ElementType;
  stacked?: boolean; // two more windows peeking out behind it
  large?: boolean; // the page's own window: its name in a bigger title bar
  menu?: ReactNode; // menu bar under the title bar
  onClose?: () => void; // dialogs: only a close button, and it calls this
  className?: string;
  bodyClassName?: string;
  status?: ReactNode[] | false | 0; // status bar fields at the bottom; empty ones are skipped
  children: ReactNode;
}) {
  const id = useId();
  const { windows, setState, forget } = useDesktop();
  const state: WindowState = windows[id]?.state ?? "normal";

  useEffect(() => () => forget(id), [id, forget]);

  return (
    <Tag
      id={id}
      className={`window win98 ${styles.window} ${stacked ? styles.stacked : ""} ${large ? styles.large : ""} ${styles[state] ?? ""} ${className}`}
    >
      <div className="title-bar">
        <Title className="title-bar-text">{title}</Title>
        <div className="title-bar-controls">
          {!onClose && (
            <>
              <button
                className="minimize"
                aria-label={t({ es: "Minimizar", en: "Minimize" })}
                onClick={(e) => {
                  const bar = e.currentTarget.closest(".title-bar")!;
                  const from = bar.getBoundingClientRect();
                  // render now, so the taskbar button is there to fly to
                  flushSync(() => setState(id, label, "minimized"));
                  const to = taskButton(id)?.getBoundingClientRect();
                  if (to) flyCaption(bar, from, to);
                }}
              />
              <button
                className="maximize"
                aria-label={t({ es: "Maximizar", en: "Maximize" })}
              />
            </>
          )}
          <button
            className="close"
            aria-label={t({ es: "Cerrar", en: "Close" })}
            onClick={onClose}
          />
        </div>
      </div>
      {menu && <div className={styles.menuBar}>{menu}</div>}
      <div className={`${styles.body} ${bodyClassName}`}>{children}</div>
      {status && status.some(Boolean) && (
        <div className={`status-bar ${styles.statusBar}`}>
          {status.filter(Boolean).map((field, i) => (
            <p key={i} className="status-bar-field">
              {field}
            </p>
          ))}
        </div>
      )}
    </Tag>
  );
}

export default Window;
