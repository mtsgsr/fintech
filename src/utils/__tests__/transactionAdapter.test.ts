import { describe, expect, it } from "vitest";
import { RawTransaction } from "../../types/sale";
import { buildSalesCsv, convertAmount, formatCurrency } from "../format";
import { mapRawTransactions } from "../transactionAdapter";

const SAMPLE_RAW: RawTransaction[] = [
  {
    id: "txn_1",
    customerName: 'Elena "Pro" Rostova',
    customerEmail: "elena@northstar.io",
    plan: "Growth Plan, Annual",
    amountUsd: 100,
    status: "paid",
    paymentMethod: "card",
    installments: 2,
    daysAgo: 5,
    time: "10:15:00",
  },
  {
    id: "txn_2",
    customerName: "Marcus Vance",
    customerEmail: "mvance@cobaltlabs.co",
    plan: "Starter Plan",
    amountUsd: 49,
    status: "processing",
    paymentMethod: "wallet",
    installments: null,
    daysAgo: 1,
    time: "16:45:00",
  },
];

describe("transactionAdapter & format utilities", () => {
  it("resolves daysAgo into ISO dates, skips malformed items, and sorts newest first", () => {
    const ref = new Date(2026, 10, 22); // 2026-11-22
    const mapped = mapRawTransactions(
      [...SAMPLE_RAW, { id: "", invalid: true }, null],
      ref
    );

    expect(mapped).toHaveLength(2);
    expect(mapped[0].id).toBe("txn_2");
    expect(mapped[0].isoDate).toBe("2026-11-21");
    expect(mapped[1].id).toBe("txn_1");
    expect(mapped[1].isoDate).toBe("2026-11-17");
  });

  it("converts and formats USD and BRL amounts", () => {
    const rates = { USD: 1, BRL: 5.5 };
    expect(convertAmount(100, "BRL", rates)).toBe(550);
    expect(formatCurrency(100, "USD", rates)).toBe("$100.00");
    expect(formatCurrency(100, "BRL", rates)).toContain("550,00");
  });

  it("escapes quotes and commas when building CSV", () => {
    const ref = new Date(2026, 10, 22);
    const sales = mapRawTransactions(SAMPLE_RAW, ref);
    const csv = buildSalesCsv(sales, "USD", { USD: 1, BRL: 5.5 });

    const lines = csv.split("\n");
    expect(lines[0]).toContain("Transaction ID,Date,Customer");
    expect(lines[2]).toContain('"Elena ""Pro"" Rostova"');
    expect(lines[2]).toContain('"Growth Plan, Annual"');
  });
});
