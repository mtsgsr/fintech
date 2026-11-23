import React from "react";
import styles from "./DateInput.module.css";

type DateInputProps = React.ComponentProps<"input"> & {
  label: string;
  id: string;
};

const DateInput = ({ label, id, ...props }: DateInputProps) => {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        className={styles.input}
        id={id}
        name={id}
        type="date"
        {...props}
      />
    </div>
  );
};

export default DateInput;
