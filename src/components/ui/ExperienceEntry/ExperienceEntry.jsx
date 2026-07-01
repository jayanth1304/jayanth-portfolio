import { Tag } from "../Tag/Tag.jsx";
import styles from "./ExperienceEntry.module.css";

function formatMonth(value) {
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1);

  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(date);
}

export function ExperienceEntry({ entry }) {
  const dateRange = `${formatMonth(entry.startDate)} – ${formatMonth(entry.endDate)}`;

  return (
    <article className={styles.entry}>
      <div className={styles.marker} aria-hidden="true" />
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{dateRange}</span>
          <span>{entry.location}</span>
        </div>
        <h3>{entry.role}</h3>
        <p className={styles.organization}>{entry.organization}</p>
        <p>{entry.summary}</p>
        <ul className={styles.contributions}>
          {entry.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
        <div className={styles.tags} aria-label={`${entry.organization} technologies`}>
          {entry.technologies.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </div>
      </div>
    </article>
  );
}
