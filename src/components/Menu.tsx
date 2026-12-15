import { useId, useRef, type ReactNode, type ToggleEvent } from "react";
import { Link } from "react-router-dom";
import styles from "./Menu.module.css";

export type MenuItem =
  | { label: ReactNode; to: string }
  | { label: ReactNode; href: string }
  | { label: ReactNode; onSelect: () => void }
  | "separator";

// Drop-down menu (menu bars, the Start button). Opening, closing on a click elsewhere
// and Escape are the browser's own popover behavior.
function Menu({
  label,
  items,
  placement = "below",
  buttonClassName = styles.trigger,
  side,
}: {
  label: ReactNode;
  items: MenuItem[];
  placement?: "below" | "above";
  buttonClassName?: string;
  side?: ReactNode; // vertical strip down the left edge (the Start menu's)
}) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // A popover sits on top of everything, so place it by hand next to its button
  function place(e: ToggleEvent<HTMLDivElement>) {
    if (e.newState !== "open" || !button.current) return;
    const rect = button.current.getBoundingClientRect();
    const style = e.currentTarget.style;
    // Buttons on the right half open leftward, so the menu stays on screen
    if (rect.left > window.innerWidth / 2) {
      style.right = `${document.documentElement.clientWidth - rect.right}px`;
      style.left = "";
    } else {
      style.left = `${rect.left}px`;
      style.right = "";
    }
    if (placement === "below") {
      style.top = `${rect.bottom}px`;
      style.bottom = "";
    } else {
      style.bottom = `${window.innerHeight - rect.top}px`;
      style.top = "";
    }
  }

  const close = () => menu.current?.hidePopover();

  return (
    <>
      <button
        ref={button}
        className={buttonClassName}
        popoverTarget={id}
        aria-haspopup="menu"
      >
        {label}
      </button>
      <div
        ref={menu}
        id={id}
        popover="auto"
        role="menu"
        className={`window win98 ${styles.menu}`}
        onBeforeToggle={place}
      >
        {side && <div className={styles.side}>{side}</div>}
        <div className={styles.items}>
          {items.map((item, i) =>
            item === "separator" ? (
              <hr key={i} className={styles.separator} />
            ) : "to" in item ? (
              <Link
                key={i}
                to={item.to}
                role="menuitem"
                className={styles.item}
                onClick={close}
              >
                {item.label}
              </Link>
            ) : "href" in item ? (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                role="menuitem"
                className={styles.item}
                onClick={close}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={i}
                role="menuitem"
                className={styles.item}
                onClick={() => {
                  close();
                  item.onSelect();
                }}
              >
                {item.label}
              </button>
            ),
          )}
        </div>
      </div>
    </>
  );
}

export default Menu;
