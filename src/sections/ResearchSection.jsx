import { getResearchBySlug } from "../content/index.js";
import { ActionLink, SectionHeading, StatusBadge } from "../components/ui/index.js";
import { Magnetic, Reveal, StaggerGroup } from "../components/motion/index.js";
import styles from "./ResearchSection.module.css";

const researchItems = ["flakeprobe", "stablecoin-aml"];

export function ResearchSection() {
  const items = researchItems.map((slug) => getResearchBySlug(slug)).filter(Boolean);

  return (
    <section className={`container sectionSpacing ${styles.section}`} id="research" aria-labelledby="research-title">
      <Reveal>
        <SectionHeading
          accent="research"
          eyebrow="RESEARCH"
          id="research-title"
          index={4}
          intro="Ongoing work in software reliability and auditable compliance systems."
          title="Research"
        />
      </Reveal>
      <StaggerGroup className={styles.grid} itemClassName={styles.gridItem}>
        {items.map((item) => (
          <article className={`surface ${styles.card}`} key={item.id}>
            <div className={styles.cardHeader}>
              <h3>{item.shortTitle}</h3>
              <StatusBadge status={item.status} />
            </div>
            <div className={styles.block}>
              <p className={styles.label}>Research question</p>
              <p>{item.problem}</p>
            </div>
            <p>{item.summary}</p>
            {item.outcomes.length > 0 ? (
              <ul className={styles.outcomes}>
                {item.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            ) : null}
            <div className={styles.actionRow}>
              <Magnetic>
                <ActionLink
                  size="compact"
                  state={{ fromPortfolio: true }}
                  to={`/research/${item.slug}`}
                  variant="secondary"
                >
                  View research
                </ActionLink>
              </Magnetic>
            </div>
          </article>
        ))}
      </StaggerGroup>
    </section>
  );
}
