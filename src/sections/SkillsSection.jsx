import { skillGroups } from "../content/index.js";
import { SectionHeading, Tag } from "../components/ui/index.js";
import { Reveal, StaggerGroup } from "../components/motion/index.js";
import styles from "./SkillsSection.module.css";

const primarySkillIds = new Set(["languages", "frontend", "backend-apis", "applied-ai"]);
const secondarySkillIds = new Set(["cloud-delivery"]);

export function SkillsSection() {
  return (
    <section className={`containerWide sectionSpacing ${styles.section}`} id="skills" aria-labelledby="skills-title">
      <Reveal>
        <SectionHeading
          accent="interaction"
          eyebrow="SKILLS"
          id="skills-title"
          index={6}
          intro="Technologies I use to design, build, test, and ship software."
          title="Skills"
        />
      </Reveal>
      <StaggerGroup className={styles.grid} itemClassName={styles.gridItem}>
        {skillGroups.map((group) => (
          <article
            className={`surface ${styles.group} ${
              primarySkillIds.has(group.id) ? styles.primaryGroup : styles.supportingGroup
            } ${secondarySkillIds.has(group.id) ? styles.secondaryGroup : ""}`}
            key={group.id}
          >
            <h3>{group.label}</h3>
            <div className={styles.tags}>
              {group.skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </article>
        ))}
      </StaggerGroup>
    </section>
  );
}
