import React from "react";
import useFetch from "../hooks/useFetch";
import { RawTransaction, Sale } from "../types/sale";
import { getDaysAgoISO } from "../utils/date";
import { mapRawTransactions } from "../utils/transactionAdapter";

export type { Sale as ISale, Sale } from "../types/sale";

const TRANSACTIONS_URL = "/api/transactions.json";

interface DataContextValue {
  /** Transactions filtered to the active [start, end] date range. */
  data: Sale[] | null;
  /** Full resolved dataset across all dates (used for detail lookups). */
  allSales: Sale[];
  loading: boolean;
  error: string | null;
  start: string;
  setStart: React.Dispatch<React.SetStateAction<string>>;
  end: string;
  setEnd: React.Dispatch<React.SetStateAction<string>>;
  refetch: () => void;
  getSaleById: (id: string) => Sale | null;
}

const DataContext = React.createContext<DataContextValue | null>(null);

export const useData = (): DataContextValue => {
  const context = React.useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataContextProvider");
  }
  return context;
};

export const DataContextProvider = ({ children }: React.PropsWithChildren) => {
  const [start, setStart] = React.useState(() => getDaysAgoISO(30));
  const [end, setEnd] = React.useState(() => getDaysAgoISO(0));

  const {
    data: rawData,
    loading,
    error,
    refetch,
  } = useFetch<RawTransaction[]>(TRANSACTIONS_URL);

  const allSales = React.useMemo(
    () => (rawData ? mapRawTransactions(rawData) : []),
    [rawData]
  );

  const filteredData = React.useMemo<Sale[] | null>(() => {
    if (!rawData) return null;
    const [rangeStart, rangeEnd] = start <= end ? [start, end] : [end, start];
    return allSales.filter(
      sale => sale.isoDate >= rangeStart && sale.isoDate <= rangeEnd
    );
  }, [rawData, allSales, start, end]);

  const getSaleById = React.useCallback(
    (id: string) => allSales.find(sale => sale.id === id) ?? null,
    [allSales]
  );

  const value = React.useMemo<DataContextValue>(
    () => ({
      data: filteredData,
      allSales,
      loading,
      error,
      start,
      setStart,
      end,
      setEnd,
      refetch,
      getSaleById,
    }),
    [filteredData, allSales, loading, error, start, end, refetch, getSaleById]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
