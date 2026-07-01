import styles from "./Tag.module.css";

const accentClasses = {
  neutral: styles.neutral,
  "full-stack": styles.fullStack,
  "applied-ai": styles.appliedAi,
  interaction: styles.interaction,
  research: styles.research,
};

export function Tag({ children, accent = "neutral" }) {
  const accentClass = accentClasses[accent] ?? accentClasses.neutral;

  return <span className={`${styles.tag} ${accentClass}`}>{children}</span>;
}
