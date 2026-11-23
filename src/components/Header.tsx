import React from "react";
import { useLocation } from "react-router-dom";

import { usePreferences } from "../context/PreferencesContext";
import { Translations } from "../i18n/translations";
import DateRange from "./DateRange";
import Months from "./Months";
import styles from "./Header.module.css";

interface RouteMeta {
  title: string;
  subtitle: string;
  showDateControls: boolean;
}

function getRouteMeta(pathname: string, t: Translations): RouteMeta {
  if (pathname === "/") {
    return {
      title: t.routes.overviewTitle,
      subtitle: t.routes.overviewSubtitle,
      showDateControls: true,
    };
  }
  if (pathname === "/sales") {
    return {
      title: t.routes.salesTitle,
      subtitle: t.routes.salesSubtitle,
      showDateControls: true,
    };
  }
  if (/^\/sales\/[^/]+$/.test(pathname)) {
    return {
      title: t.routes.saleDetailTitle,
      subtitle: t.routes.saleDetailSubtitle,
      showDateControls: false,
    };
  }
  if (pathname === "/settings") {
    return {
      title: t.routes.settingsTitle,
      subtitle: t.routes.settingsSubtitle,
      showDateControls: false,
    };
  }
  return {
    title: t.routes.notFoundTitle,
    subtitle: t.routes.notFoundSubtitle,
    showDateControls: false,
  };
}

const Header = () => {
  const { pathname } = useLocation();
  const { currency, rates, fxStatus, t } = usePreferences();
  const meta = getRouteMeta(pathname, t);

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
