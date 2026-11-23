import { usePreferences } from "../context/PreferencesContext";
import MonthBtn from "./MonthBtn";
import styles from "./Months.module.css";

const Months = () => {
  const { t } = usePreferences();

  return (
    <div
      className={styles.months}
      role="group"
      aria-label={t.dateRange.presetsAriaLabel}
    >
      <MonthBtn offset={-3} />
      <MonthBtn offset={-2} />
      <MonthBtn offset={-1} />
      <MonthBtn offset={0} />
    </div>
  );
};

export default Months;
