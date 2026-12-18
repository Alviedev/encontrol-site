import { useState, type ReactNode } from "react";
import { FaSearch } from "react-icons/fa";
import { t } from "../i18n";
import windowStyles from "./Window.module.css";
import styles from "./SearchBox.module.css";

// Plain lowercase text without accents, so "leon" finds "León"
const fold = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

// Whether any of the texts contains the query (an empty query matches everything)
export function matchesSearch(query: string, ...texts: string[]): boolean {
  const q = fold(query.trim());
  return !q || texts.some((text) => fold(text).includes(q));
}

// Shown in place of a list when nothing matches: a gray strip, not text on the background
export function NoResults({ children }: { children: ReactNode }) {
  return <p className={styles.empty}>{children}</p>;
}

// A "Buscar" toggle button, like Explorer's Search button: pressed in, it opens a
// text box that filters the list as you type; pressed again (or Esc), it closes
// and clears the search. Closed by default, so searching feels optional.
function SearchBox({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(value !== "");
  const label = t({ es: "Buscar", en: "Search" });

  function close() {
    setOpen(false);
    onChange("");
  }

  return (
    <div className={styles.search}>
      <button
        type="button"
        className={`${windowStyles.button} ${styles.toggle} ${open ? windowStyles.pressed : ""}`}
        aria-pressed={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <FaSearch aria-hidden="true" />
        {label}
      </button>
      {open && (
        <input
          type="search"
          aria-label={label}
          value={value}
          placeholder={placeholder}
          autoFocus
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        />
      )}
    </div>
  );
}

export default SearchBox;
