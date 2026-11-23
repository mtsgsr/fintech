import { usePreferences } from "../context/PreferencesContext";
import styles from "./Settings.module.css";

const Settings = () => {
  const {
    theme,
    setTheme,
    currency,
    setCurrency,
    useLiveFx,
    setUseLiveFx,
    rates,
    fxStatus,
    fxDate,
    refetchFx,
    resetPreferences,
  } = usePreferences();

  return (
    <section className={styles.page} aria-label="Application settings">
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Appearance</h2>
          <p className={styles.cardDescription}>
            Choose your preferred color theme. Saved automatically in your
            browser.
          </p>
        </div>

        <div
          className={styles.segmented}
          role="group"
          aria-label="Theme selection"
        >
          <button
            type="button"
            className={`${styles.optionBtn}${
              theme === "dark" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme("dark")}
          >
            Dark Mode
          </button>
          <button
            type="button"
            className={`${styles.optionBtn}${
              theme === "light" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={theme === "light"}
            onClick={() => setTheme("light")}
          >
            Light Mode
          </button>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Display Currency</h2>
          <p className={styles.cardDescription}>
            Transactions are stored in USD and converted on the fly when viewing
            in BRL.
          </p>
        </div>

        <div
          className={styles.segmented}
          role="group"
          aria-label="Currency selection"
        >
          <button
            type="button"
            className={`${styles.optionBtn}${
              currency === "USD" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={currency === "USD"}
            onClick={() => setCurrency("USD")}
          >
            USD ($) — US Dollar
          </button>
          <button
            type="button"
            className={`${styles.optionBtn}${
              currency === "BRL" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={currency === "BRL"}
            onClick={() => setCurrency("BRL")}
          >
            BRL (R$) — Brazilian Real
          </button>
        </div>

        <label className={styles.toggleRow} htmlFor="live-fx-toggle">
          <span className={styles.toggleLabel}>
            <span className={styles.toggleTitle}>Live Exchange Rates</span>
            <span className={styles.toggleHint}>
              Fetch daily USD → BRL reference rates from the Frankfurter API
              with automatic offline fallback.
            </span>
          </span>
          <input
            id="live-fx-toggle"
            type="checkbox"
            className={styles.checkbox}
            checked={useLiveFx}
            onChange={e => setUseLiveFx(e.target.checked)}
          />
        </label>

        <div className={styles.fxInfo}>
          <div>
            Active rate:{" "}
            <span className={`${styles.fxRate} tabular-nums`}>
              1 USD = R$ {rates.BRL.toFixed(4)}
            </span>{" "}
            (
            {fxStatus === "live"
              ? `Live ECB rate${fxDate ? ` · ${fxDate}` : ""}`
              : fxStatus === "loading"
              ? "Updating..."
              : "Offline fallback rate"}
            )
          </div>

          {useLiveFx && (
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={refetchFx}
            >
              Refresh rate
            </button>
          )}
        </div>
      </div>

      <div className={styles.footerActions}>
        <button
          type="button"
          className={styles.secondaryBtn}
          onClick={resetPreferences}
        >
          Reset to Defaults
        </button>
      </div>
    </section>
  );
};

export default Settings;
