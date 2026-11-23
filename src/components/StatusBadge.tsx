import { SaleStatus } from "../types/sale";
import { formatStatusLabel } from "../utils/format";
import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  status: SaleStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {formatStatusLabel(status)}
    </span>
  );
};

export default StatusBadge;
