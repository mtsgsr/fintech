import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import DateInput from "./DateInput";
import styles from "./DateRange.module.css";

const DateRange = () => {
  const { start, setStart, end, setEnd } = useData();
  const { t } = usePreferences();

  return (
    <form
      className={styles.form}
      onSubmit={e => e.preventDefault()}
      aria-label={t.dateRange.ariaLabel}
    >
      <DateInput
        id="date-range-start"
        label={t.dateRange.startDate}
        value={start}
        max={end}
        onChange={({ target }) => setStart(target.value)}
      />
      <DateInput
        id="date-range-end"
        label={t.dateRange.endDate}
        value={end}
        min={start}
        onChange={({ target }) => setEnd(target.value)}
      />
    </form>
  );
};

export default DateRange;
