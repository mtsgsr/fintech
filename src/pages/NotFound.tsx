import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => {
  return (
    <section className={styles.container} aria-label="Page not found">
      <span className={styles.code}>404</span>
      <h2 className={styles.title}>We couldn&apos;t find that page</h2>
      <p className={styles.description}>
        The route you tried to open doesn&apos;t exist. Head back to the
        dashboard overview to continue exploring.
      </p>
      <Link to="/" className={styles.link}>
        Back to Overview
      </Link>
    </section>
  );
};

export default NotFound;
