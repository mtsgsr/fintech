import React from "react";

import EmptyState from "../components/EmptyState";
import SalesGraph from "../components/SalesGraph";
import Skeleton from "../components/Skeleton";
import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import { PaymentMethod } from "../types/sale";
import { formatCurrency, formatPaymentMethodLabel } from "../utils/format";
import styles from "./Summary.module.css";

const PAYMENT_METHODS: PaymentMethod[] = ["card", "wallet", "ach", "wire"];

const Summary = () => {
  const { data, loading, error, refetch } = useData();
  const { currency, rates } = usePreferences();

  const metrics = React.useMemo(() => {
    if (!data) return null;

    let grossVolume = 0;
    let grossCount = 0;
    let paidVolume = 0;
    let paidCount = 0;
    let processingVolume = 0;
    let processingCount = 0;
    let failedVolume = 0;
    let failedCount = 0;

    const methodTotals: Record<PaymentMethod, { volume: number; count: number }> =
      {
        card: { volume: 0, count: 0 },
        wallet: { volume: 0, count: 0 },
        ach: { volume: 0, count: 0 },
        wire: { volume: 0, count: 0 },
      };

    for (const item of data) {
      if (item.status !== "failed") {
        grossVolume += item.amount;
        grossCount += 1;
        methodTotals[item.paymentMethod].volume += item.amount;
        methodTotals[item.paymentMethod].count += 1;
      }

      if (item.status === "paid") {
        paidVolume += item.amount;
        paidCount += 1;
      } else if (item.status === "processing") {
        processingVolume += item.amount;
        processingCount += 1;
      } else {
        failedVolume += item.amount;
        failedCount += 1;
      }
    }

    const conversionRate =
      data.length > 0 ? Math.round((paidCount / data.length) * 100) : 0;

    const breakdown = PAYMENT_METHODS.map(method => {
      const entry = methodTotals[method];
      const share =
        grossVolume > 0 ? Math.round((entry.volume / grossVolume) * 100) : 0;
      return {
        method,
        label: formatPaymentMethodLabel(method),
        volume: entry.volume,
        count: entry.count,
        share,
      };
    }).sort((a, b) => b.volume - a.volume);

    return {
      totalCount: data.length,
      grossVolume,
      grossCount,
      paidVolume,
      paidCount,
      processingVolume,
      processingCount,
      failedVolume,
      failedCount,
      conversionRate,
      breakdown,
    };
  }, [data]);

  if (loading && !data) {
    return (
      <section className={styles.page} aria-label="Loading overview">
        <div className={styles.kpiGrid}>
          {[0, 1, 2, 3].map(idx => (
            <div key={idx} className={styles.kpiCard}>
              <Skeleton width="45%" height={14} />
              <Skeleton width="75%" height={30} />
              <Skeleton width="60%" height={14} />
            </div>
          ))}
        </div>
        <div className={styles.panel}>
          <Skeleton width="30%" height={20} />
          <Skeleton width="100%" height={320} />
        </div>
      </section>
    );
  }

  if (error && !data) {
    return (
      <EmptyState
        role="alert"
        title="Unable to load revenue data"
        description={error}
        actionLabel="Try again"
        onAction={refetch}
      />
    );
  }

  if (!data || !metrics) return null;

  return (
    <section className={styles.page} aria-label="Revenue overview">
      <div className={styles.kpiGrid}>
        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>Gross Volume</h2>
          <span className={`${styles.kpiValue} tabular-nums`}>
            {formatCurrency(metrics.grossVolume, currency, rates)}
          </span>
          <span className={styles.kpiMeta}>
            {metrics.grossCount} active transactions
          </span>
        </article>

        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>Paid</h2>
          <span className={`${styles.kpiValue} ${styles.kpiPaid} tabular-nums`}>
            {formatCurrency(metrics.paidVolume, currency, rates)}
          </span>
          <span className={styles.kpiMeta}>
            {metrics.paidCount} settled payments
          </span>
        </article>

        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>Processing</h2>
          <span
            className={`${styles.kpiValue} ${styles.kpiProcessing} tabular-nums`}
          >
            {formatCurrency(metrics.processingVolume, currency, rates)}
          </span>
          <span className={styles.kpiMeta}>
            {metrics.processingCount} pending settlement
          </span>
        </article>

        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>Approval Rate</h2>
          <span className={`${styles.kpiValue} tabular-nums`}>
            {metrics.conversionRate}%
          </span>
          <span className={styles.kpiMeta}>
            {metrics.failedCount} failed (
            {formatCurrency(metrics.failedVolume, currency, rates)})
          </span>
        </article>
      </div>

      <section className={styles.panel} aria-labelledby="revenue-trend-heading">
        <div className={styles.panelHeader}>
          <h2 id="revenue-trend-heading" className={styles.panelTitle}>
            Daily Revenue Trend
          </h2>
          <span className={styles.panelSubtitle}>
            {metrics.totalCount} total transactions in selected period
          </span>
        </div>
        <SalesGraph data={data} />
      </section>

      <section
        className={styles.panel}
        aria-labelledby="payment-breakdown-heading"
      >
        <div className={styles.panelHeader}>
          <h2 id="payment-breakdown-heading" className={styles.panelTitle}>
            Payment Method Breakdown
          </h2>
          <span className={styles.panelSubtitle}>
            Share of gross volume (excludes failed payments)
          </span>
        </div>

        {metrics.grossCount === 0 ? (
          <EmptyState
            title="No payment breakdown available"
            description="Adjust the date range to see payment method distribution."
          />
        ) : (
          <div className={styles.breakdownList}>
            {metrics.breakdown.map(item => (
              <div key={item.method} className={styles.breakdownItem}>
                <div className={styles.breakdownTop}>
                  <span className={styles.breakdownName}>{item.label}</span>
                  <span className={`${styles.breakdownAmount} tabular-nums`}>
                    {formatCurrency(item.volume, currency, rates)}
                  </span>
                </div>
                <div
                  className={styles.barTrack}
                  role="progressbar"
                  aria-label={`${item.label} share`}
                  aria-valuenow={item.share}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={styles.barFill}
                    style={{ width: `${item.share}%` }}
                  />
                </div>
                <div className={`${styles.breakdownMeta} tabular-nums`}>
                  <span>{item.count} transactions</span>
                  <span>{item.share}% of volume</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </section>
  );
};

export default Summary;
