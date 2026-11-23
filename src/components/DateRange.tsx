import { useData } from "../context/DataContext";
import DateInput from "./DateInput";
import styles from "./DateRange.module.css";

const DateRange = () => {
  const { start, setStart, end, setEnd } = useData();

  return (
    <form
      className={styles.form}
      onSubmit={e => e.preventDefault()}
      aria-label="Date range filter"
    >
      <DateInput
        id="date-range-start"
        label="Start Date"
        value={start}
        max={end}
        onChange={({ target }) => setStart(target.value)}
      />
      <DateInput
        id="date-range-end"
        label="End Date"
        value={end}
        min={start}
        onChange={({ target }) => setEnd(target.value)}
      />
    </form>
  );
};

export default DateRange;
