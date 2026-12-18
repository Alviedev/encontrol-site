import type { ReactNode } from "react";
import Window from "./Window";
import styles from "./PageHeader.module.css";

// The top of a list page: a window with the page's name in its title bar and the
// intro text and controls inside, so nothing sits loose on the background.
// `aside` goes in its own window beside it (the sign-up invitation).
function PageHeader({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  const header = (
    <Window
      title={title}
      titleAs="h1"
      large
      className={aside ? "" : styles.window}
      bodyClassName={styles.body}
    >
      {children}
    </Window>
  );
  return aside ? (
    <div className={`${styles.window} ${styles.withAside}`}>
      {header}
      {aside}
    </div>
  ) : (
    header
  );
}

// A row of the header's controls (sort, view, search), wrapping on narrow screens
export function HeaderControls({ children }: { children: ReactNode }) {
  return <div className={styles.controls}>{children}</div>;
}

export default PageHeader;
