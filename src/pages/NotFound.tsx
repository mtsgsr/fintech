import { Link } from "react-router-dom";
import { usePreferences } from "../context/PreferencesContext";
import styles from "./NotFound.module.css";

const NotFound = () => {
  const { t } = usePreferences();

  return (
    <section className={styles.container} aria-label={t.routes.notFoundTitle}>
      <span className={styles.code}>404</span>
      <h2 className={styles.title}>{t.notFound.title}</h2>
      <p className={styles.description}>{t.notFound.description}</p>
      <Link to="/" className={styles.link}>
        {t.notFound.backToOverview}
      </Link>
    </section>
  );
};

export default NotFound;
