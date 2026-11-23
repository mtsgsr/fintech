import React from "react";

import EmptyState from "../components/EmptyState";
import Skeleton from "../components/Skeleton";
import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import { PaymentMethod } from "../types/sale";
import { formatCurrency } from "../utils/format";
import styles from "./Summary.module.css";

const SalesGraph = React.lazy(() => import("../components/SalesGraph"));

const PAYMENT_METHODS: PaymentMethod[] = ["card", "wallet", "ach", "wire"];

const Summary = () => {
  const { data, loading, error, refetch } = useData();
  const { currency, rates, t } = usePreferences();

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
        label: t.paymentMethods[method],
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
  }, [data, t.paymentMethods]);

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
        title={t.overview.loadErrorTitle}
        description={error}
        actionLabel={t.overview.tryAgain}
        onAction={refetch}
      />
    );
  }

  if (!data || !metrics) return null;

  return (
    <section className={styles.page} aria-label={t.routes.overviewTitle}>
      <div className={styles.kpiGrid}>
        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>{t.overview.grossVolume}</h2>
          <span className={`${styles.kpiValue} tabular-nums`}>
            {formatCurrency(metrics.grossVolume, currency, rates)}
          </span>
          <span className={styles.kpiMeta}>
            {t.overview.activeTransactions(metrics.grossCount)}
          </span>
        </article>

        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>{t.overview.paid}</h2>
          <span className={`${styles.kpiValue} ${styles.kpiPaid} tabular-nums`}>
            {formatCurrency(metrics.paidVolume, currency, rates)}
          </span>
          <span className={styles.kpiMeta}>
            {t.overview.settledPayments(metrics.paidCount)}
          </span>
        </article>

        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>{t.overview.processing}</h2>
          <span
            className={`${styles.kpiValue} ${styles.kpiProcessing} tabular-nums`}
          >
            {formatCurrency(metrics.processingVolume, currency, rates)}
          </span>
          <span className={styles.kpiMeta}>
            {t.overview.pendingSettlement(metrics.processingCount)}
          </span>
        </article>

        <article className={styles.kpiCard}>
          <h2 className={styles.kpiLabel}>{t.overview.approvalRate}</h2>
          <span className={`${styles.kpiValue} tabular-nums`}>
            {metrics.conversionRate}%
          </span>
          <span className={styles.kpiMeta}>
            {t.overview.failedSummary(
              metrics.failedCount,
              formatCurrency(metrics.failedVolume, currency, rates)
            )}
          </span>
        </article>
      </div>

      <section className={styles.panel} aria-labelledby="revenue-trend-heading">
        <div className={styles.panelHeader}>
          <h2 id="revenue-trend-heading" className={styles.panelTitle}>
            {t.overview.dailyRevenueTrend}
          </h2>
          <span className={styles.panelSubtitle}>
            {t.overview.totalTransactionsInPeriod(metrics.totalCount)}
          </span>
        </div>
        <React.Suspense fallback={<Skeleton height={320} width="100%" />}>
          <SalesGraph data={data} />
        </React.Suspense>
      </section>

      <section
        className={styles.panel}
        aria-labelledby="payment-breakdown-heading"
      >
        <div className={styles.panelHeader}>
          <h2 id="payment-breakdown-heading" className={styles.panelTitle}>
            {t.overview.paymentMethodBreakdown}
          </h2>
          <span className={styles.panelSubtitle}>
            {t.overview.paymentBreakdownSubtitle}
          </span>
        </div>

        {metrics.grossCount === 0 ? (
          <EmptyState
            title={t.overview.noPaymentBreakdownTitle}
            description={t.overview.noPaymentBreakdownDesc}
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
                  aria-label={item.label}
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
                  <span>{t.overview.transactionsCount(item.count)}</span>
                  <span>{t.overview.percentOfVolume(item.share)}</span>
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
