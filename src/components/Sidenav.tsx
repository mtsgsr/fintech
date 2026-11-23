import { NavLink } from "react-router-dom";

import FintechSVG from "../assets/FintechSVG";
import { OverviewIcon, SalesIcon, SettingsIcon } from "../assets/NavIcons";
import { usePreferences } from "../context/PreferencesContext";
import styles from "./Sidenav.module.css";

const Sidenav = () => {
  const { theme, toggleTheme, language, toggleLanguage, t } = usePreferences();

  const navItems = [
    { to: "/", label: t.nav.overview, Icon: OverviewIcon, end: true },
    { to: "/sales", label: t.nav.sales, Icon: SalesIcon, end: false },
    { to: "/settings", label: t.nav.settings, Icon: SettingsIcon, end: true },
  ] as const;

  return (
    <aside className={styles.sidenav} aria-label="Sidebar">
      <div>
        <div className={styles.brand}>
          <FintechSVG title="Fintech" />
        </div>
        <nav aria-label="Primary navigation">
          <ul className={styles.navList}>
            {navItems.map(({ to, label, Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`
                  }
                >
                  <span className={styles.iconWrap} aria-hidden="true">
                    <Icon />
                  </span>
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.themeBtn}
          onClick={toggleTheme}
          aria-label={t.nav.switchThemeTo(theme === "dark" ? "light" : "dark")}
        >
          <span>{t.nav.theme}</span>
          <span>{theme === "dark" ? t.nav.dark : t.nav.light}</span>
        </button>

        <button
          type="button"
          className={styles.themeBtn}
          onClick={toggleLanguage}
          aria-label={t.nav.switchLanguage}
        >
          <span>{t.nav.language}</span>
          <span>{language === "pt-BR" ? "PT-BR" : "EN"}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidenav;
