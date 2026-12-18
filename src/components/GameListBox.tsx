import { Link } from "react-router-dom";
import { formatRelease, getReleaseOrder, type Game } from "../data/common";
import styles from "./GameListBox.module.css";

// A white 98 list box of games, newest first: thumbnail, title and (unless `compact`)
// release date. Scrolls once it's full.
function GameListBox({
  games,
  compact = false,
}: {
  games: Game[];
  compact?: boolean;
}) {
  const sorted = [...games].sort((a, b) =>
    getReleaseOrder(b.release).localeCompare(getReleaseOrder(a.release)),
  );
  return (
    <ul
      className={`sunken-panel ${styles.list} ${compact ? styles.compact : ""}`}
    >
      {sorted.map((game) => (
        <li key={game.id}>
          <Link to={`/games/${game.id}`} className={styles.game}>
            <img src={game.capsuleUrl ?? game.imageUrl} alt="" loading="lazy" />
            <span className={styles.title}>{game.title}</span>
            {!compact && (
              <span className={styles.date}>{formatRelease(game.release)}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default GameListBox;
