import MonthBtn from "./MonthBtn";
import styles from "./Months.module.css";

const Months = () => {
  return (
    <div className={styles.months} role="group" aria-label="Quick month presets">
      <MonthBtn offset={-3} />
      <MonthBtn offset={-2} />
      <MonthBtn offset={-1} />
      <MonthBtn offset={0} />
    </div>
  );
};

export default Months;
