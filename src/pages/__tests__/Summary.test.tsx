import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { DataContextProvider } from "../../context/DataContext";
import { PreferencesProvider } from "../../context/PreferencesContext";
import { RawTransaction } from "../../types/sale";
import Summary from "../Summary";

const FIXTURE: RawTransaction[] = [
  {
    id: "txn_1",
    customerName: "Elena Rostova",
    customerEmail: "elena@northstar.io",
    plan: "Growth Plan",
    amountUsd: 200,
    status: "paid",
    paymentMethod: "card",
    installments: 1,
    daysAgo: 2,
    time: "10:00:00",
  },
  {
    id: "txn_2",
    customerName: "Marcus Vance",
    customerEmail: "mvance@cobaltlabs.co",
    plan: "Starter Plan",
    amountUsd: 100,
    status: "processing",
    paymentMethod: "wallet",
    installments: null,
    daysAgo: 3,
    time: "12:00:00",
  },
  {
    id: "txn_3",
    customerName: "Priya Nair",
    customerEmail: "priya@veridian.dev",
    plan: "Pro Analytics",
    amountUsd: 50,
    status: "failed",
    paymentMethod: "ach",
    installments: null,
    daysAgo: 4,
    time: "15:00:00",
  },
];

function renderSummary() {
  return render(
    <MemoryRouter>
      <PreferencesProvider>
        <DataContextProvider>
          <Summary />
        </DataContextProvider>
      </PreferencesProvider>
    </MemoryRouter>
  );
}

describe("Summary (Overview) page", () => {
  it("computes and renders KPI totals, approval rate, and payment breakdown", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async url => {
      if (String(url).includes("/api/transactions.json")) {
        return {
          ok: true,
          status: 200,
          json: async () => FIXTURE,
        } as Response;
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({
          base: "USD",
          quote: "BRL",
          date: "2026-11-22",
          rate: 5.5,
        }),
      } as Response;
    });

    renderSummary();

    await waitFor(() =>
      expect(screen.getByText("$300.00")).toBeInTheDocument()
    );
    expect(screen.getAllByText("$200.00").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("$100.00").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("33%")).toBeInTheDocument();
    expect(screen.getByText("Credit Card")).toBeInTheDocument();
    expect(screen.getByText("Digital Wallet")).toBeInTheDocument();
  });

  it("renders an error alert when transactions fail to load", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({}),
    } as Response);

    renderSummary();

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Unable to load revenue data"
      )
    );
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});
