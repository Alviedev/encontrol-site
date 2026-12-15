import type { ReactNode } from "react";
import Window from "./Window";
import styles from "./Dialog.module.css";

// Window that opens over the page, with OK/Cancel-style buttons along the bottom.
// No dimmed backdrop: old dialogs just sat on top.
function Dialog({
  title,
  onClose,
  actions,
  children,
}: {
  title: string;
  onClose: () => void;
  actions: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.layer}>
      <Window
        title={title}
        onClose={onClose}
        titleAs="h3"
        className={styles.dialog}
        bodyClassName={styles.body}
      >
        {children}
        <div className={styles.actions}>{actions}</div>
      </Window>
    </div>
  );
}

export default Dialog;
