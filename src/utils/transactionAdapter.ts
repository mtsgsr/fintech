import { PaymentMethod, RawTransaction, Sale, SaleStatus } from "../types/sale";
import { getDaysAgoISO } from "./date";

const VALID_STATUSES = new Set<SaleStatus>(["paid", "processing", "failed"]);
const VALID_PAYMENT_METHODS = new Set<PaymentMethod>([
  "card",
  "wallet",
  "ach",
  "wire",
]);

export function isValidRawTransaction(value: unknown): value is RawTransaction {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;

  return (
    typeof record.id === "string" &&
    record.id.length > 0 &&
    typeof record.customerName === "string" &&
    typeof record.customerEmail === "string" &&
    typeof record.plan === "string" &&
    typeof record.amountUsd === "number" &&
    Number.isFinite(record.amountUsd) &&
    VALID_STATUSES.has(record.status as SaleStatus) &&
    VALID_PAYMENT_METHODS.has(record.paymentMethod as PaymentMethod) &&
    (record.installments === null || typeof record.installments === "number") &&
    typeof record.daysAgo === "number" &&
    Number.isFinite(record.daysAgo) &&
    typeof record.time === "string"
  );
}

export function mapRawTransactionToSale(
  raw: RawTransaction,
  now: Date = new Date()
): Sale {
  const isoDate = getDaysAgoISO(raw.daysAgo, now);
  return {
    id: raw.id,
    customerName: raw.customerName,
    customerEmail: raw.customerEmail,
    plan: raw.plan,
    amount: raw.amountUsd,
    status: raw.status,
    paymentMethod: raw.paymentMethod,
    date: `${isoDate} ${raw.time}`,
    isoDate,
    installments: raw.installments,
  };
}

/**
 * Validates and maps raw JSON transactions into sorted domain `Sale` objects
 * (newest first). Invalid entries are safely skipped rather than crashing the UI.
 */
export function mapRawTransactions(
  rawList: unknown,
  now: Date = new Date()
): Sale[] {
  if (!Array.isArray(rawList)) return [];

  return rawList
    .filter(isValidRawTransaction)
    .map(raw => mapRawTransactionToSale(raw, now))
    .sort((a, b) => b.date.localeCompare(a.date));
}
