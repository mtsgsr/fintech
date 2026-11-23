import React from "react";
import { useLocation } from "react-router-dom";

import { usePreferences } from "../context/PreferencesContext";
import DateRange from "./DateRange";
import Months from "./Months";
import styles from "./Header.module.css";

interface RouteMeta {
  title: string;
  subtitle: string;
  showDateControls: boolean;
}

function getRouteMeta(pathname: string): RouteMeta {
  if (pathname === "/") {
    return {
      title: "Overview",
      subtitle: "Revenue performance, daily trends, and payment mix",
      showDateControls: true,
    };
  }
  if (pathname === "/sales") {
    return {
      title: "Sales",
      subtitle: "Search, filter, sort, and export customer transactions",
      showDateControls: true,
    };
  }
  if (pathname.startsWith("/sales/")) {
    return {
      title: "Transaction Details",
      subtitle: "Individual payment receipt and settlement metadata",
      showDateControls: false,
    };
  }
  if (pathname === "/settings") {
    return {
      title: "Settings",
      subtitle: "Appearance, display currency, and live exchange rates",
      showDateControls: false,
    };
  }
  return {
    title: "Page Not Found",
    subtitle: "The requested view does not exist",
    showDateControls: false,
  };
}

const Header = () => {
  const { pathname } = useLocation();
  const { currency, rates, fxStatus } = usePreferences();
  const meta = getRouteMeta(pathname);

  React.useEffect(() => {
    document.title = `Fintech | ${meta.title}`;
  }, [meta.title]);

  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{meta.title}</h1>
          <p className={styles.subtitle}>{meta.subtitle}</p>
        </div>

        <div className={styles.metaBadges}>
          <span className={`${styles.currencyPill} tabular-nums`}>
            {currency === "BRL" && (
              <span
                className={
                  fxStatus === "live" ? styles.liveDot : styles.fallbackDot
                }
                aria-hidden="true"
              />
            )}
            {currency === "USD"
              ? "USD ($)"
              : `BRL (1 USD = R$ ${rates.BRL.toFixed(2)})`}
          </span>
        </div>
      </div>

      {meta.showDateControls && (
        <div className={styles.controls}>
          <DateRange />
          <Months />
        </div>
      )}
    </header>
  );
};

export default Header;
