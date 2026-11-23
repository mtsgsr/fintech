import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { DataContextProvider } from "../../context/DataContext";
import { PreferencesProvider } from "../../context/PreferencesContext";
import { RawTransaction } from "../../types/sale";
import Sales from "../Sales";

const FIXTURE: RawTransaction[] = [
  {
    id: "txn_101",
    customerName: "Alice Mercer",
    customerEmail: "alice@example.com",
    plan: "Enterprise Suite",
    amountUsd: 1250,
    status: "paid",
    paymentMethod: "wire",
    installments: null,
    daysAgo: 1,
    time: "09:00:00",
  },
  {
    id: "txn_102",
    customerName: "Bruno Silva",
    customerEmail: "bruno@example.com",
    plan: "Starter Plan",
    amountUsd: 49,
    status: "failed",
    paymentMethod: "card",
    installments: 1,
    daysAgo: 2,
    time: "11:00:00",
  },
  {
    id: "txn_103",
    customerName: "Clara Chen",
    customerEmail: "clara@example.com",
    plan: "Growth Plan",
    amountUsd: 149,
    status: "processing",
    paymentMethod: "wallet",
    installments: null,
    daysAgo: 3,
    time: "14:00:00",
  },
];

function renderSales() {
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

  return render(
    <MemoryRouter initialEntries={["/sales"]}>
      <PreferencesProvider>
        <DataContextProvider>
          <Sales />
        </DataContextProvider>
      </PreferencesProvider>
    </MemoryRouter>
  );
}

describe("Sales page", () => {
  it("filters by search query, status, and clears filters", async () => {
    const user = userEvent.setup();
    renderSales();

    await waitFor(() =>
      expect(screen.getByText("Alice Mercer")).toBeInTheDocument()
    );

    await user.selectOptions(screen.getByLabelText("Status"), "failed");
    expect(screen.getByText("Bruno Silva")).toBeInTheDocument();
    expect(screen.queryByText("Alice Mercer")).not.toBeInTheDocument();

    await user.type(screen.getByLabelText("Search"), "nonexistent-customer");
    expect(screen.getByText("No matching transactions")).toBeInTheDocument();

    await user.click(
      screen.getAllByRole("button", { name: "Clear filters" })[0]
    );
    expect(screen.getByText("Alice Mercer")).toBeInTheDocument();
    expect(screen.getByText("Clara Chen")).toBeInTheDocument();
  });

  it("sorts transactions by amount ascending", async () => {
    const user = userEvent.setup();
    renderSales();

    await waitFor(() =>
      expect(screen.getByText("Alice Mercer")).toBeInTheDocument()
    );

    await user.selectOptions(screen.getByLabelText("Sort by"), "amount_asc");

    const links = screen.getAllByRole("link");
    expect(links.map(l => l.getAttribute("href"))).toEqual([
      "/sales/txn_102",
      "/sales/txn_103",
      "/sales/txn_101",
    ]);
  });
});
