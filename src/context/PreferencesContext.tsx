import React from "react";
import useFetch from "../hooks/useFetch";
import { Language, Translations, translations } from "../i18n/translations";
import {
  CurrencyCode,
  DEFAULT_EXCHANGE_RATES,
  ExchangeRates,
} from "../types/sale";

export type ThemeMode = "dark" | "light";
export type FxStatus = "live" | "fallback" | "loading";

interface FrankfurterResponse {
  base: string;
  date: string;
  rates: {
    BRL?: number;
  };
}

interface StoredPreferences {
  theme: ThemeMode;
  language: Language;
  currency: CurrencyCode;
  useLiveFx: boolean;
}

const STORAGE_KEY = "fintech.preferences.v1";
const FRANKFURTER_URL = "https://api.frankfurter.app/latest?from=USD&to=BRL";

const DEFAULT_PREFERENCES: StoredPreferences = {
  theme: "dark",
  language: "en",
  currency: "USD",
  useLiveFx: true,
};

function readStoredPreferences(): StoredPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
    return {
      theme: parsed.theme === "light" ? "light" : "dark",
      language: parsed.language === "pt-BR" ? "pt-BR" : "en",
      currency: parsed.currency === "BRL" ? "BRL" : "USD",
      useLiveFx:
        typeof parsed.useLiveFx === "boolean" ? parsed.useLiveFx : true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  locale: "en-US" | "pt-BR";
  t: Translations;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  useLiveFx: boolean;
  setUseLiveFx: (enabled: boolean) => void;
  rates: ExchangeRates;
  fxStatus: FxStatus;
  fxDate: string | null;
  refetchFx: () => void;
  resetPreferences: () => void;
}

const PreferencesContext = React.createContext<PreferencesContextValue | null>(
  null
);

export const usePreferences = (): PreferencesContextValue => {
  const context = React.useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within a PreferencesProvider");
  }
  return context;
};

export const PreferencesProvider = ({ children }: React.PropsWithChildren) => {
  const [prefs, setPrefs] = React.useState<StoredPreferences>(() =>
    readStoredPreferences()
  );

  React.useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
    document.documentElement.lang = prefs.language;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [prefs]);

  const {
    data: fxResponse,
    loading: fxLoading,
    error: fxError,
    refetch: refetchFx,
  } = useFetch<FrankfurterResponse>(FRANKFURTER_URL, {
    enabled: prefs.useLiveFx,
    cacheTtlMs: 5 * 60_000,
  });

  const liveBrlRate = fxResponse?.rates?.BRL;
  const hasValidLiveRate =
    prefs.useLiveFx &&
    typeof liveBrlRate === "number" &&
    Number.isFinite(liveBrlRate) &&
    liveBrlRate > 0;

  const rates: ExchangeRates = React.useMemo(
    () =>
      hasValidLiveRate
        ? { USD: 1, BRL: liveBrlRate }
        : DEFAULT_EXCHANGE_RATES,
    [hasValidLiveRate, liveBrlRate]
  );

  const fxStatus: FxStatus = React.useMemo(() => {
    if (!prefs.useLiveFx) return "fallback";
    if (fxLoading && !hasValidLiveRate) return "loading";
    if (hasValidLiveRate && !fxError) return "live";
    return "fallback";
  }, [prefs.useLiveFx, fxLoading, hasValidLiveRate, fxError]);

  const setTheme = React.useCallback((theme: ThemeMode) => {
    setPrefs(prev => ({ ...prev, theme }));
  }, []);

  const toggleTheme = React.useCallback(() => {
    setPrefs(prev => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  const setLanguage = React.useCallback((language: Language) => {
    setPrefs(prev => ({ ...prev, language }));
  }, []);

  const toggleLanguage = React.useCallback(() => {
    setPrefs(prev => ({
      ...prev,
      language: prev.language === "en" ? "pt-BR" : "en",
    }));
  }, []);

  const setCurrency = React.useCallback((currency: CurrencyCode) => {
    setPrefs(prev => ({ ...prev, currency }));
  }, []);

  const setUseLiveFx = React.useCallback((useLiveFx: boolean) => {
    setPrefs(prev => ({ ...prev, useLiveFx }));
  }, []);

  const resetPreferences = React.useCallback(() => {
    setPrefs(DEFAULT_PREFERENCES);
  }, []);

  const value = React.useMemo<PreferencesContextValue>(
    () => ({
      theme: prefs.theme,
      setTheme,
      toggleTheme,
      language: prefs.language,
      setLanguage,
      toggleLanguage,
      locale: prefs.language === "pt-BR" ? "pt-BR" : "en-US",
      t: translations[prefs.language],
      currency: prefs.currency,
      setCurrency,
      useLiveFx: prefs.useLiveFx,
      setUseLiveFx,
      rates,
      fxStatus,
      fxDate: hasValidLiveRate ? fxResponse?.date ?? null : null,
      refetchFx,
      resetPreferences,
    }),
    [
      prefs.theme,
      prefs.language,
      prefs.currency,
      prefs.useLiveFx,
      setTheme,
      toggleTheme,
      setLanguage,
      toggleLanguage,
      setCurrency,
      setUseLiveFx,
      rates,
      fxStatus,
      hasValidLiveRate,
      fxResponse?.date,
      refetchFx,
      resetPreferences,
    ]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};
