import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  LayersIcon,
  PaymentMethodIcon,
  PrinterIcon,
  ReceiptIcon,
  XIcon,
} from "../assets/ReceiptIcons";
import EmptyState from "../components/EmptyState";
import Skeleton from "../components/Skeleton";
import StatusBadge from "../components/StatusBadge";
import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import { SaleStatus } from "../types/sale";
import { formatDisplayDate } from "../utils/date";
import { formatCurrency } from "../utils/format";
import styles from "./Sale.module.css";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const STATUS_CARD_CLASS: Record<SaleStatus, string> = {
  paid: styles.statusPaid,
  processing: styles.statusProcessing,
  failed: styles.statusFailed,
};

const Sale = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSaleById, loading, error, refetch } = useData();
  const { currency, rates, locale, t } = usePreferences();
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
          <Skeleton width="100%" height={56} />
          <div className={styles.grid}>
            <Skeleton height={76} />
            <Skeleton height={76} />
            <Skeleton height={76} />
            <Skeleton height={76} />
          </div>
        </div>
      </section>
    );
  }

  if (error && !sale) {
    return (
      <EmptyState
        role="alert"
        title={t.receipt.loadErrorTitle}
        description={error}
        actionLabel={t.receipt.tryAgain}
        onAction={refetch}
      />
    );
  }

  if (!sale) {
    return (
      <EmptyState
        title={t.receipt.notFoundTitle}
        description={t.receipt.notFoundDesc(id ?? "")}
        actionLabel={t.receipt.backToSales}
        onAction={() => navigate("/sales")}
      />
    );
  }

  const timePart = sale.date.split(" ")[1] ?? "";
  const installmentText =
    sale.installments && sale.installments > 1
      ? t.receipt.installmentsOf(
          sale.installments,
          formatCurrency(sale.amount / sale.installments, currency, rates)
        )
      : t.receipt.singlePayment;

  const finalStepClass =
    sale.status === "paid"
      ? styles.stepDone
      : sale.status === "processing"
      ? styles.stepPending
      : styles.stepFailed;

  const finalStepTitle =
    sale.status === "paid"
      ? t.receipt.stepSettled
      : sale.status === "processing"
      ? t.receipt.stepSettling
      : t.receipt.stepDeclined;

  const finalStepSubtitle =
    sale.status === "paid"
      ? t.receipt.stepFundsCaptured
      : sale.status === "processing"
      ? t.receipt.stepInProgress
      : t.receipt.stepPaymentFailed;

  return (
    <section className={styles.page} aria-label={t.routes.saleDetailTitle}>
      <div className={styles.actionBar}>
        <Link to="/sales" className={styles.backLink}>
          <ArrowLeftIcon width={16} height={16} />
          {t.receipt.backToSales}
        </Link>

        <button
          type="button"
          className={styles.printBtn}
          onClick={() => window.print()}
        >
          <PrinterIcon width={15} height={15} />
          {t.receipt.printReceipt}
        </button>
      </div>

      <article
        className={`${styles.receipt} ${STATUS_CARD_CLASS[sale.status]}`}
      >
        <header className={styles.receiptHeader}>
          <div className={styles.customerGroup}>
            <span className={styles.avatar} aria-hidden="true">
              {getInitials(sale.customerName)}
            </span>
            <div className={styles.customerInfo}>
              <h2 className={styles.customerName}>{sale.customerName}</h2>
              <a
                href={`mailto:${sale.customerEmail}`}
                className={styles.customerEmail}
              >
                {sale.customerEmail}
              </a>
            </div>
          </div>

          <div className={styles.amountBlock}>
            <span className={`${styles.amount} tabular-nums`}>
              {formatCurrency(sale.amount, currency, rates)}
            </span>
            {currency === "BRL" && (
              <span className={`${styles.baseAmount} tabular-nums`}>
                {t.receipt.baseUsd(formatCurrency(sale.amount, "USD", rates))}
              </span>
            )}
            <StatusBadge status={sale.status} />
          </div>
        </header>

        <ol
          className={styles.timeline}
          aria-label={t.receipt.progressAriaLabel}
        >
          <li className={`${styles.step} ${styles.stepDone}`}>
            <span className={styles.stepIcon}>
              <CheckIcon width={14} height={14} />
            </span>
            <div className={styles.stepText}>
              <span className={styles.stepTitle}>{t.receipt.stepCreated}</span>
              <span className={styles.stepSubtitle}>
                {formatDisplayDate(sale.isoDate, locale)}
              </span>
            </div>
          </li>

          <li
            className={`${styles.step} ${
              sale.status === "failed" ? styles.stepFailed : styles.stepDone
            }`}
          >
            <span className={styles.stepIcon}>
              {sale.status === "failed" ? (
                <XIcon width={14} height={14} />
              ) : (
                <CheckIcon width={14} height={14} />
              )}
            </span>
            <div className={styles.stepText}>
              <span className={styles.stepTitle}>
                {t.receipt.stepAuthorized}
              </span>
              <span className={styles.stepSubtitle}>
                {sale.status === "failed"
                  ? t.receipt.stepIssuerRejected
                  : t.receipt.stepVerified}
              </span>
            </div>
          </li>

          <li className={`${styles.step} ${finalStepClass}`}>
            <span className={styles.stepIcon}>
              {sale.status === "paid" ? (
                <CheckIcon width={14} height={14} />
              ) : sale.status === "processing" ? (
                <ClockIcon width={14} height={14} />
              ) : (
                <XIcon width={14} height={14} />
              )}
            </span>
            <div className={styles.stepText}>
              <span className={styles.stepTitle}>{finalStepTitle}</span>
              <span className={styles.stepSubtitle}>{finalStepSubtitle}</span>
            </div>
          </li>
        </ol>

        <div className={styles.idBar}>
          <div className={styles.idGroup}>
            <span className={styles.idLabel}>{t.receipt.transactionId}</span>
            <span className={styles.idValue}>{sale.id}</span>
          </div>
          <button
            type="button"
            className={`${styles.copyBtn}${
              copied ? ` ${styles.copyBtnSuccess}` : ""
            }`}
            onClick={handleCopyId}
          >
            {copied ? (
              <CheckIcon width={14} height={14} />
            ) : (
              <CopyIcon width={14} height={14} />
            )}
            {copied ? t.receipt.copied : t.receipt.copyId}
          </button>
        </div>

        <dl className={styles.grid}>
          <div className={styles.detailItem}>
            <span className={styles.detailIcon}>
              <LayersIcon />
            </span>
            <div className={styles.detailContent}>
              <dt className={styles.detailLabel}>{t.receipt.plan}</dt>
              <dd className={styles.detailValue}>{sale.plan}</dd>
            </div>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailIcon}>
              <CalendarIcon />
            </span>
            <div className={styles.detailContent}>
              <dt className={styles.detailLabel}>{t.receipt.timestamp}</dt>
              <dd className={`${styles.detailValue} tabular-nums`}>
                {formatDisplayDate(sale.isoDate, locale)}
                {timePart ? ` · ${timePart}` : ""}
              </dd>
            </div>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailIcon}>
              <PaymentMethodIcon method={sale.paymentMethod} />
            </span>
            <div className={styles.detailContent}>
              <dt className={styles.detailLabel}>{t.receipt.paymentMethod}</dt>
              <dd className={styles.detailValue}>
                {t.paymentMethods[sale.paymentMethod]}
              </dd>
            </div>
          </div>

          <div className={styles.detailItem}>
            <span className={styles.detailIcon}>
              <ReceiptIcon />
            </span>
            <div className={styles.detailContent}>
              <dt className={styles.detailLabel}>{t.receipt.installments}</dt>
              <dd className={`${styles.detailValue} tabular-nums`}>
                {installmentText}
              </dd>
            </div>
          </div>
        </dl>
      </article>
    </section>
  );
};

export default Sale;
