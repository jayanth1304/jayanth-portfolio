import { getFeaturedWorkItems } from "../content/index.js";
import { SectionHeading, WorkCard } from "../components/ui/index.js";
import { Reveal, StaggerGroup } from "../components/motion/index.js";
import styles from "./WorkSection.module.css";

export function WorkSection() {
  const featuredItems = getFeaturedWorkItems().filter((item) => item.routeType === "work");

  return (
    <section className={`containerWide sectionSpacing ${styles.section}`} id="projects" aria-labelledby="projects-title">
      <Reveal>
        <SectionHeading
          accent="applied-ai"
          eyebrow="PROJECTS"
          id="projects-title"
          index={3}
          intro="Full-stack, applied AI, and developer-focused work built around real problems and measurable outcomes."
          title="Projects"
        />
      </Reveal>
      <StaggerGroup className={styles.grid}>
        {featuredItems.map((item) => (
          <WorkCard item={item} key={item.id} />
        ))}
      </StaggerGroup>
    </section>
  );
}
