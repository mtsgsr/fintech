import React from "react";
import { useSearchParams } from "react-router-dom";

import EmptyState from "../components/EmptyState";
import SalesItem from "../components/SalesItem";
import Skeleton from "../components/Skeleton";
import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import { PaymentMethod, SaleStatus } from "../types/sale";
import { downloadSalesCsv } from "../utils/format";
import styles from "./Sales.module.css";

type StatusFilter = "all" | SaleStatus;
type MethodFilter = "all" | PaymentMethod;
type SortOption =
  | "date_desc"
  | "date_asc"
  | "amount_desc"
  | "amount_asc"
  | "customer_asc";

const PAGE_SIZE = 12;

const Sales = () => {
  const { data, loading, error, refetch } = useData();
  const { currency, rates } = usePreferences();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const statusFilter = (searchParams.get("status") as StatusFilter) || "all";
  const methodFilter = (searchParams.get("method") as MethodFilter) || "all";
  const sortBy = (searchParams.get("sort") as SortOption) || "date_desc";
  const rawPage = Number(searchParams.get("page") ?? "1");
  const requestedPage =
    Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const updateParam = (key: string, value: string, defaultValue: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (key !== "page") {
      next.delete("page");
    }
    setSearchParams(next, { replace: true });
  };

  const hasActiveFilters =
    query.trim().length > 0 ||
    statusFilter !== "all" ||
    methodFilter !== "all" ||
    sortBy !== "date_desc";

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredSales = React.useMemo(() => {
    if (!data) return [];
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = data.filter(sale => {
      if (statusFilter !== "all" && sale.status !== statusFilter) return false;
      if (methodFilter !== "all" && sale.paymentMethod !== methodFilter)
        return false;
      if (normalizedQuery) {
        const haystack =
          `${sale.id} ${sale.customerName} ${sale.customerEmail} ${sale.plan}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "date_asc":
          return a.date.localeCompare(b.date);
        case "amount_desc":
          return b.amount - a.amount;
        case "amount_asc":
          return a.amount - b.amount;
        case "customer_asc":
          return a.customerName.localeCompare(b.customerName);
        case "date_desc":
        default:
          return b.date.localeCompare(a.date);
      }
    });
  }, [data, query, statusFilter, methodFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredSales.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredSales.slice(startIndex, startIndex + PAGE_SIZE);

  if (loading && !data) {
    return (
      <section className={styles.page} aria-label="Loading transactions">
        {[0, 1, 2, 3, 4, 5].map(idx => (
          <div key={idx} className={styles.skeletonRow}>
            <Skeleton height={22} width="100%" />
          </div>
        ))}
      </section>
    );
  }

  if (error && !data) {
    return (
      <EmptyState
        role="alert"
        title="Unable to load transactions"
        description={error}
        actionLabel="Try again"
        onAction={refetch}
      />
    );
  }

  if (!data) return null;

  return (
    <section className={styles.page} aria-label="Transactions list">
      <div className={styles.toolbar}>
        <div className={`${styles.field} ${styles.searchField}`}>
          <label className={styles.label} htmlFor="sales-search">
            Search
          </label>
          <input
            id="sales-search"
            type="search"
            className={styles.input}
            placeholder="Customer, email, plan, or ID..."
            value={query}
            onChange={e => updateParam("q", e.target.value, "")}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="sales-status">
            Status
          </label>
          <select
            id="sales-status"
            className={styles.select}
            value={statusFilter}
            onChange={e => updateParam("status", e.target.value, "all")}
          >
            <option value="all">All statuses</option>
            <option value="paid">Paid</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="sales-method">
            Payment
          </label>
          <select
            id="sales-method"
            className={styles.select}
            value={methodFilter}
            onChange={e => updateParam("method", e.target.value, "all")}
          >
            <option value="all">All methods</option>
            <option value="card">Credit Card</option>
            <option value="wallet">Digital Wallet</option>
            <option value="ach">ACH Transfer</option>
            <option value="wire">Wire Transfer</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="sales-sort">
            Sort by
          </label>
          <select
            id="sales-sort"
            className={styles.select}
            value={sortBy}
            onChange={e => updateParam("sort", e.target.value, "date_desc")}
          >
            <option value="date_desc">Newest first</option>
            <option value="date_asc">Oldest first</option>
            <option value="amount_desc">Amount: High to Low</option>
            <option value="amount_asc">Amount: Low to High</option>
            <option value="customer_asc">Customer: A–Z</option>
          </select>
        </div>

        <button
          type="button"
          className={styles.exportBtn}
          disabled={filteredSales.length === 0}
          onClick={() => downloadSalesCsv(filteredSales, currency, rates)}
        >
          Export CSV
        </button>
      </div>

      <div className={styles.metaBar}>
        <span className="tabular-nums">
          {filteredSales.length === 0
            ? "0 transactions"
            : `Showing ${startIndex + 1}–${Math.min(
                startIndex + PAGE_SIZE,
                filteredSales.length
              )} of ${filteredSales.length} transactions`}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={clearFilters}
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredSales.length === 0 ? (
        <EmptyState
          title={
            hasActiveFilters
              ? "No matching transactions"
              : "No transactions in this date range"
          }
          description={
            hasActiveFilters
              ? "Try broadening your search or clearing one of the active filters."
              : "Select another date range or month preset above to view transactions."
          }
          actionLabel={hasActiveFilters ? "Clear filters" : undefined}
          onAction={hasActiveFilters ? clearFilters : undefined}
        />
      ) : (
        <>
          <div className={styles.listHeader} aria-hidden="true">
            <span>ID</span>
            <span>Customer</span>
            <span>Date</span>
            <span>Method</span>
            <span>Status</span>
            <span>Amount</span>
          </div>

          <ul className={styles.list}>
            {pageItems.map(sale => (
              <li key={sale.id}>
                <SalesItem sale={sale} />
              </li>
            ))}
          </ul>

          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Pagination">
              <span className={`${styles.pageInfo} tabular-nums`}>
                Page {currentPage} of {totalPages}
              </span>
              <div className={styles.pageButtons}>
                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={currentPage <= 1}
                  onClick={() =>
                    updateParam("page", String(currentPage - 1), "1")
                  }
                >
                  Previous
                </button>
                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    updateParam("page", String(currentPage + 1), "1")
                  }
                >
                  Next
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </section>
  );
};

export default Sales;
