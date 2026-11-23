import { useData } from "../context/DataContext";
import { usePreferences } from "../context/PreferencesContext";
import { getMonthRange } from "../utils/date";
import styles from "./MonthBtn.module.css";

interface MonthBtnProps {
  offset: number;
}

const MonthBtn = ({ offset }: MonthBtnProps) => {
  const { start, end, setStart, setEnd } = useData();
  const { locale } = usePreferences();
  const range = getMonthRange(offset, undefined, locale);
  const isActive = start === range.start && end === range.end;

  function handleSelect() {
    setStart(range.start);
    setEnd(range.end);
  }

  return (
    <button
      type="button"
      className={`${styles.button}${isActive ? ` ${styles.active}` : ""}`}
      aria-pressed={isActive}
      onClick={handleSelect}
    >
      {range.label}
    </button>
  );
};

export default MonthBtn;
