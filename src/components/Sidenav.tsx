import { NavLink } from "react-router-dom";

import FintechSVG from "../assets/FintechSVG";
import { OverviewIcon, SalesIcon, SettingsIcon } from "../assets/NavIcons";
import { usePreferences } from "../context/PreferencesContext";
import styles from "./Sidenav.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Overview", Icon: OverviewIcon, end: true },
  { to: "/sales", label: "Sales", Icon: SalesIcon, end: false },
  { to: "/settings", label: "Settings", Icon: SettingsIcon, end: true },
] as const;

const Sidenav = () => {
  const { theme, toggleTheme } = usePreferences();

  return (
    <aside className={styles.sidenav} aria-label="Sidebar">
      <div>
        <div className={styles.brand}>
          <FintechSVG title="Fintech" />
        </div>
        <nav aria-label="Primary navigation">
          <ul className={styles.navList}>
            {NAV_ITEMS.map(({ to, label, Icon, end }) => (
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
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <span>Theme</span>
          <span>{theme === "dark" ? "Dark" : "Light"}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidenav;
