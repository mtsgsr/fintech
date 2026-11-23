import { usePreferences } from "../context/PreferencesContext";
import styles from "./Settings.module.css";

const Settings = () => {
  const {
    theme,
    setTheme,
    language,
    setLanguage,
    currency,
    setCurrency,
    useLiveFx,
    setUseLiveFx,
    rates,
    fxStatus,
    fxDate,
    refetchFx,
    resetPreferences,
    t,
  } = usePreferences();

  return (
    <section className={styles.page} aria-label={t.routes.settingsTitle}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{t.settings.appearanceTitle}</h2>
          <p className={styles.cardDescription}>{t.settings.appearanceDesc}</p>
        </div>

        <div
          className={styles.segmented}
          role="group"
          aria-label={t.settings.appearanceTitle}
        >
          <button
            type="button"
            className={`${styles.optionBtn}${
              theme === "dark" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme("dark")}
          >
            {t.settings.darkMode}
          </button>
          <button
            type="button"
            className={`${styles.optionBtn}${
              theme === "light" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={theme === "light"}
            onClick={() => setTheme("light")}
          >
            {t.settings.lightMode}
          </button>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{t.settings.languageTitle}</h2>
          <p className={styles.cardDescription}>{t.settings.languageDesc}</p>
        </div>

        <div
          className={styles.segmented}
          role="group"
          aria-label={t.settings.languageTitle}
        >
          <button
            type="button"
            className={`${styles.optionBtn}${
              language === "en" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
          >
            {t.settings.english}
          </button>
          <button
            type="button"
            className={`${styles.optionBtn}${
              language === "pt-BR" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={language === "pt-BR"}
            onClick={() => setLanguage("pt-BR")}
          >
            {t.settings.portuguese}
          </button>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{t.settings.currencyTitle}</h2>
          <p className={styles.cardDescription}>{t.settings.currencyDesc}</p>
        </div>

        <div
          className={styles.segmented}
          role="group"
          aria-label={t.settings.currencyTitle}
        >
          <button
            type="button"
            className={`${styles.optionBtn}${
              currency === "USD" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={currency === "USD"}
            onClick={() => setCurrency("USD")}
          >
            {t.settings.usdOption}
          </button>
          <button
            type="button"
            className={`${styles.optionBtn}${
              currency === "BRL" ? ` ${styles.optionActive}` : ""
            }`}
            aria-pressed={currency === "BRL"}
            onClick={() => setCurrency("BRL")}
          >
            {t.settings.brlOption}
          </button>
        </div>

        <label className={styles.toggleRow} htmlFor="live-fx-toggle">
          <span className={styles.toggleLabel}>
            <span className={styles.toggleTitle}>{t.settings.liveFxTitle}</span>
            <span className={styles.toggleHint}>{t.settings.liveFxHint}</span>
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
            {t.settings.activeRate}{" "}
            <span className={`${styles.fxRate} tabular-nums`}>
              1 USD = R$ {rates.BRL.toFixed(4)}
            </span>{" "}
            (
            {fxStatus === "live"
              ? t.settings.liveEcbRate(fxDate)
              : fxStatus === "loading"
              ? t.settings.updating
              : t.settings.offlineFallbackRate}
            )
          </div>

          {useLiveFx && (
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={refetchFx}
            >
              {t.settings.refreshRate}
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
          {t.settings.resetDefaults}
        </button>
      </div>
    </section>
  );
};

export default Settings;
