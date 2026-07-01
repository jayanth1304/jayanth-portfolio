import { SectionLabel } from "../SectionLabel/SectionLabel.jsx";
import styles from "./SectionHeading.module.css";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  index,
  accent = "default",
  id,
}) {
  return (
    <div className={styles.heading}>
      <SectionLabel accent={accent} index={index}>
        {eyebrow}
      </SectionLabel>
      <h2 id={id}>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  );
}
