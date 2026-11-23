import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  role?: "status" | "alert";
}

const EmptyState = ({
  title,
  description,
  actionLabel,
  onAction,
  role = "status",
}: EmptyStateProps) => {
  return (
    <div className={styles.container} role={role}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {actionLabel && onAction && (
        <button type="button" className={styles.action} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
