import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import EmptyState from "../components/EmptyState";
import Skeleton from "../components/Skeleton";
import StatusBadge from "../components/StatusBadge";
import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import { formatDisplayDate } from "../utils/date";
import { formatCurrency, formatPaymentMethodLabel } from "../utils/format";
import styles from "./Sale.module.css";

const Sale = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSaleById, loading, error, refetch } = useData();
  const { currency, rates } = usePreferences();
  const [copied, setCopied] = React.useState(false);

  const sale = id ? getSaleById(id) : null;

  const handleCopyId = async () => {
    if (!sale) return;
    try {
      await navigator.clipboard.writeText(sale.id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  if (loading && !sale) {
    return (
      <section className={styles.page} aria-label="Loading transaction details">
        <div className={styles.receipt}>
          <Skeleton width="40%" height={28} />
          <Skeleton width="100%" height={48} />
          <div className={styles.grid}>
            <Skeleton height={72} />
            <Skeleton height={72} />
            <Skeleton height={72} />
            <Skeleton height={72} />
          </div>
        </div>
      </section>
    );
  }

  if (error && !sale) {
    return (
      <EmptyState
        role="alert"
        title="Unable to load transaction"
        description={error}
        actionLabel="Try again"
        onAction={refetch}
      />
    );
  }

  if (!sale) {
    return (
      <EmptyState
        title="Transaction not found"
        description={`We couldn't find a transaction with ID "${id ?? ""}".`}
        actionLabel="Back to Sales"
        onAction={() => navigate("/sales")}
      />
    );
  }

  const timePart = sale.date.split(" ")[1] ?? "";
  const installmentText =
    sale.installments && sale.installments > 1
      ? `${sale.installments}x of ${formatCurrency(
          sale.amount / sale.installments,
          currency,
          rates
        )}`
      : "Single payment";

  return (
    <section className={styles.page} aria-label="Transaction receipt">
      <Link to="/sales" className={styles.backLink}>
        ← Back to Sales
      </Link>

      <article className={styles.receipt}>
        <header className={styles.receiptHeader}>
          <div className={styles.customerInfo}>
            <h2 className={styles.customerName}>{sale.customerName}</h2>
            <span className={styles.customerEmail}>{sale.customerEmail}</span>
          </div>

          <div className={styles.amountBlock}>
            <span className={`${styles.amount} tabular-nums`}>
              {formatCurrency(sale.amount, currency, rates)}
            </span>
            <StatusBadge status={sale.status} />
          </div>
        </header>

        <div className={styles.idBar}>
          <div>
            <span className={styles.idLabel}>Transaction ID</span>
            <span className={styles.idValue}>{sale.id}</span>
          </div>
          <button
            type="button"
            className={styles.copyBtn}
            onClick={handleCopyId}
          >
            {copied ? "Copied!" : "Copy ID"}
          </button>
        </div>

        <dl className={styles.grid}>
          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>Product / Plan</dt>
            <dd className={styles.detailValue}>{sale.plan}</dd>
          </div>

          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>Timestamp</dt>
            <dd className={`${styles.detailValue} tabular-nums`}>
              {formatDisplayDate(sale.isoDate)}
              {timePart ? ` · ${timePart}` : ""}
            </dd>
          </div>

          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>Payment Method</dt>
            <dd className={styles.detailValue}>
              {formatPaymentMethodLabel(sale.paymentMethod)}
            </dd>
          </div>

          <div className={styles.detailItem}>
            <dt className={styles.detailLabel}>Installments</dt>
            <dd className={`${styles.detailValue} tabular-nums`}>
              {installmentText}
            </dd>
          </div>
        </dl>
      </article>
    </section>
  );
};

export default Sale;
