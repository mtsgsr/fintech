import { usePreferences } from "../context/PreferencesContext";
import { SaleStatus } from "../types/sale";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  status: SaleStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const { t } = usePreferences();

  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {t.status[status]}
    </span>
  );
};

export default StatusBadge;
