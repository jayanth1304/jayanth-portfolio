import styles from "./StatusBadge.module.css";

const statusMap = {
  completed: {
    label: "Completed",
    className: styles.completed,
  },
  active: {
    label: "Active",
    className: styles.active,
  },
  "research-in-progress": {
    label: "Research in progress",
    className: styles.researchInProgress,
  },
};

export function StatusBadge({ status }) {
  const statusConfig = statusMap[status] ?? {
    label: "Status pending",
    className: styles.neutral,
  };

  return (
    <span className={`${styles.statusBadge} ${statusConfig.className}`}>
      <span className={styles.indicator} aria-hidden="true" />
      <span>{statusConfig.label}</span>
    </span>
  );
}
