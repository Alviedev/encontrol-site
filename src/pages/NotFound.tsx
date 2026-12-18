import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";
import windowStyles from "../components/Window.module.css";
import { usePageMeta } from "../meta";
import PageHeader from "../components/PageHeader";

function NotFound() {
  usePageMeta({ title: "404", noindex: true });
  return (
    <div className={styles.container}>
      <PageHeader title="404">
        <p>Estas "Out of bounds" !</p>
        <p>... En otras palabras, esta pagina no existe.</p>
        <Link to="/" className={windowStyles.button}>
          Volver al inicio
        </Link>
      </PageHeader>
    </div>
  );
}

export default NotFound;
