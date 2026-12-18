import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import styles from "./SectionHeader.module.css";
import windowStyles from "./Window.module.css";

// Section title in a gray strip, with an optional "see all" button on the right
function SectionHeader({
  title,
  to,
  linkLabel,
  onLinkClick,
}: {
  title: string;
  to?: string;
  linkLabel?: string;
  onLinkClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <div className={styles.header}>
      <h2>{title}</h2>
      {to && (
        <Link to={to} className={windowStyles.button} onClick={onLinkClick}>
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export default SectionHeader;
