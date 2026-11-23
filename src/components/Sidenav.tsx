import { NavLink } from "react-router-dom";

import FintechSVG from "../assets/FintechSVG";
import overviewIcon from "../assets/icons/resumo.svg";
import salesIcon from "../assets/icons/vendas.svg";
import settingsIcon from "../assets/icons/configuracoes.svg";
import { usePreferences } from "../context/PreferencesContext";
import styles from "./Sidenav.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: overviewIcon, end: true },
  { to: "/sales", label: "Sales", icon: salesIcon, end: false },
  { to: "/settings", label: "Settings", icon: settingsIcon, end: true },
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
            {NAV_ITEMS.map(item => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ""}`
                  }
                >
                  <span className={styles.iconWrap} aria-hidden="true">
                    <img src={item.icon} alt="" />
                  </span>
                  <span>{item.label}</span>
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
