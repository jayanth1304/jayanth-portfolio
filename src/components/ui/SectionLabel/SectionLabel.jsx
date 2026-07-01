import styles from "./SectionLabel.module.css";

const accentClasses = {
  default: styles.default,
  "full-stack": styles.fullStack,
  "applied-ai": styles.appliedAi,
  interaction: styles.interaction,
  research: styles.research,
};

export function SectionLabel({ index, children, accent = "default" }) {
  const formattedIndex =
    index === undefined || index === null
      ? null
      : String(index).padStart(2, "0");
  const accentClass = accentClasses[accent] ?? accentClasses.default;

  return (
    <p className={`${styles.sectionLabel} ${accentClass}`}>
      {formattedIndex ? (
        <span className={styles.index} aria-hidden="true">
          {formattedIndex}
        </span>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
