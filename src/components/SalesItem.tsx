import { Link } from "react-router-dom";

import { usePreferences } from "../context/PreferencesContext";
import { Sale } from "../types/sale";
import { formatDisplayDate } from "../utils/date";
import { formatCurrency, formatPaymentMethodLabel } from "../utils/format";
import StatusBadge from "./StatusBadge";
import styles from "./SalesItem.module.css";

interface SalesItemProps {
  sale: Sale;
}

const SalesItem = ({ sale }: SalesItemProps) => {
  const { currency, rates } = usePreferences();

  return (
    <article className={styles.row}>
      <Link
        to={`/sales/${sale.id}`}
        className={styles.idLink}
        aria-label={`View transaction ${sale.id} for ${sale.customerName}`}
      >
        {sale.id}
      </Link>

      <div className={styles.customer}>
        <span className={styles.customerName}>{sale.customerName}</span>
        <span className={styles.plan}>{sale.plan}</span>
      </div>

      <span className={styles.date}>{formatDisplayDate(sale.isoDate)}</span>

      <span className={styles.method}>
        {formatPaymentMethodLabel(sale.paymentMethod)}
      </span>

      <div className={styles.statusCell}>
        <StatusBadge status={sale.status} />
      </div>

      <span className={`${styles.amount} tabular-nums`}>
        {formatCurrency(sale.amount, currency, rates)}
      </span>
    </article>
  );
};

export default SalesItem;
