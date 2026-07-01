import { Link } from "react-router";

import { TiltSurface } from "../../motion/index.js";
import { StatusBadge } from "../StatusBadge/StatusBadge.jsx";
import { Tag } from "../Tag/Tag.jsx";
import styles from "./WorkCard.module.css";

const focusAccentMap = {
  "full-stack-engineering": "full-stack",
  "applied-ai": "applied-ai",
  "interactive-experiences": "interaction",
  "research-experimentation": "research",
};

const panelClassMap = {
  "ta-copilot": styles.panelAi,
  flakeprobe: styles.panelResearch,
  "agentic-coursebot": styles.panelStack,
  "stablecoin-aml": styles.panelAml,
};

export function WorkCard({ item }) {
  const routePath = item.routeType === "research"
    ? `/research/${item.slug}`
    : `/work/${item.slug}`;
  const routeLabel = item.routeType === "research" ? "Research" : "Project";
  const panelClass = panelClassMap[item.id] ?? styles.panelStack;
  const primaryAccent = focusAccentMap[item.focusAreaIds[0]] ?? "neutral";

  return (
    <TiltSurface>
      <article className={`surface ${styles.card}`}>
        <Link
          aria-label={`View ${item.title}`}
          className={styles.cardLink}
          data-cursor="interactive"
          state={{ fromPortfolio: true }}
          to={routePath}
        >
          <div className={`${styles.visualPanel} ${panelClass}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className={styles.content}>
            <div className={styles.metaRow}>
              <span className={styles.routeType}>{routeLabel}</span>
              <StatusBadge status={item.status} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <div className={styles.tags} aria-label={`${item.shortTitle} technologies`}>
              {item.technologies.slice(0, 3).map((technology) => (
                <Tag accent={primaryAccent} key={technology}>
                  {technology}
                </Tag>
              ))}
            </div>
            <span className={styles.detailCue}>View Details</span>
          </div>
        </Link>
      </article>
    </TiltSurface>
  );
}
