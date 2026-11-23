export type SaleStatus = "paid" | "processing" | "failed";

export type PaymentMethod = "card" | "wallet" | "ach" | "wire";

export type CurrencyCode = "USD" | "BRL";

export type ExchangeRates = Record<CurrencyCode, number>;

export const DEFAULT_EXCHANGE_RATES: ExchangeRates = {
  USD: 1,
  BRL: 5.5,
};

/**
 * Shape of a record stored in /api/transactions.json.
 * Uses relative `daysAgo` offsets so the dataset stays fresh regardless of
 * when the dashboard is opened.
 */
export interface RawTransaction {
  id: string;
  customerName: string;
  customerEmail: string;
  plan: string;
  amountUsd: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  installments: number | null;
  daysAgo: number;
  time: string;
}

/**
 * Resolved domain model consumed across the UI.
 */
export interface Sale {
  id: string;
  customerName: string;
  customerEmail: string;
  plan: string;
  /** Base transaction amount in USD. */
  amount: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  /** Full timestamp in `YYYY-MM-DD HH:mm:ss` format. */
  date: string;
  /** Date portion in `YYYY-MM-DD` format for fast range comparisons. */
  isoDate: string;
  installments: number | null;
}
