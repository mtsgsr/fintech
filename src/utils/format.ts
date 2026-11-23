import {
  CurrencyCode,
  DEFAULT_EXCHANGE_RATES,
  ExchangeRates,
  PaymentMethod,
  Sale,
  SaleStatus,
} from "../types/sale";

const CURRENCY_LOCALES: Record<CurrencyCode, string> = {
  USD: "en-US",
  BRL: "pt-BR",
};

export function convertAmount(
  amountUsd: number,
  currency: CurrencyCode,
  rates: ExchangeRates = DEFAULT_EXCHANGE_RATES
): number {
  const rate = rates[currency] ?? 1;
  return amountUsd * rate;
}

export function formatCurrency(
  amountUsd: number,
  currency: CurrencyCode = "USD",
  rates: ExchangeRates = DEFAULT_EXCHANGE_RATES
): string {
  const converted = convertAmount(amountUsd, currency, rates);
  return new Intl.NumberFormat(CURRENCY_LOCALES[currency], {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(converted);
}

export function formatCompactCurrency(
  amountUsd: number,
  currency: CurrencyCode = "USD",
  rates: ExchangeRates = DEFAULT_EXCHANGE_RATES
): string {
  const converted = convertAmount(amountUsd, currency, rates);
  return new Intl.NumberFormat(CURRENCY_LOCALES[currency], {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(converted);
}

export function formatStatusLabel(status: SaleStatus): string {
  switch (status) {
    case "paid":
      return "Paid";
    case "processing":
      return "Processing";
    case "failed":
      return "Failed";
  }
}

export function formatPaymentMethodLabel(method: PaymentMethod): string {
  switch (method) {
    case "card":
      return "Credit Card";
    case "wallet":
      return "Digital Wallet";
    case "ach":
      return "ACH Transfer";
    case "wire":
      return "Wire Transfer";
  }
}

function escapeCsvCell(value: string | number | null): string {
  const str = value === null ? "" : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildSalesCsv(
  sales: Sale[],
  currency: CurrencyCode = "USD",
  rates: ExchangeRates = DEFAULT_EXCHANGE_RATES
): string {
  const headers = [
    "Transaction ID",
    "Date",
    "Customer",
    "Email",
    "Plan",
    "Status",
    "Payment Method",
    "Installments",
    `Amount (${currency})`,
  ];

  const rows = sales.map(sale => {
    const converted = convertAmount(sale.amount, currency, rates).toFixed(2);
    return [
      sale.id,
      sale.date,
      sale.customerName,
      sale.customerEmail,
      sale.plan,
      formatStatusLabel(sale.status),
      formatPaymentMethodLabel(sale.paymentMethod),
      sale.installments ?? 1,
      converted,
    ]
      .map(escapeCsvCell)
      .join(",");
  });

  return [headers.join(","), ...rows].join("\n");
}

export function downloadSalesCsv(
  sales: Sale[],
  currency: CurrencyCode,
  rates: ExchangeRates,
  filename = "fintech-transactions.csv"
): void {
  const csv = buildSalesCsv(sales, currency, rates);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
