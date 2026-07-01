import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

import { getProjectBySlug } from "../../content/index.js";
import { Magnetic, Reveal, StaggerGroup } from "../../components/motion/index.js";
import { ActionLink, SectionLabel, StatusBadge, Tag } from "../../components/ui/index.js";
import styles from "./ProjectPage.module.css";

export function ProjectPage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);
  const arrivedFromPortfolio = location.state?.fromPortfolio === true;

  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });
    const timeout = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 80);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [slug]);

  function handleBackToPortfolio(event) {
    if (!arrivedFromPortfolio) {
      return;
    }

    event.preventDefault();
    navigate(-1);
  }

  if (!project) {
    return (
      <section className={`containerNarrow sectionSpacing ${styles.project}`} aria-labelledby="project-title">
        <div className={`surface ${styles.pagePanel}`}>
          <SectionLabel>Project route</SectionLabel>
          <h1 id="project-title">Project not found</h1>
          <p>No project matches this route.</p>
          <ActionLink variant="secondary" to="/">
            Return home
          </ActionLink>
        </div>
      </section>
    );
  }

  return (
    <section className={`container sectionSpacing ${styles.project}`} aria-labelledby="project-title">
      <article className={`surface ${styles.pagePanel}`}>
        <Reveal>
          <SectionLabel accent="full-stack">Project</SectionLabel>
        </Reveal>
        <Reveal className={styles.headingGroup} delay={0.08}>
          <h1 id="project-title">{project.title}</h1>
          <StatusBadge status={project.status} />
        </Reveal>
        <Reveal as="p" className={styles.summary} delay={0.14}>
          {project.summary}
        </Reveal>
        <StaggerGroup className={styles.detailGrid}>
          <section className={styles.detailBlock} aria-labelledby="project-problem-title">
            <h2 id="project-problem-title">Problem</h2>
            <p>{project.problem}</p>
          </section>
          <section className={styles.detailBlock} aria-labelledby="project-contributions-title">
            <h2 id="project-contributions-title">Contributions</h2>
            <ul>
              {project.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </section>
          {project.outcomes.length > 0 ? (
            <section className={styles.detailBlock} aria-labelledby="project-outcomes-title">
              <h2 id="project-outcomes-title">Outcomes</h2>
              <ul>
                {project.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className={styles.detailBlock} aria-labelledby="project-tech-title">
            <h2 id="project-tech-title">Technologies</h2>
            <div className={styles.tags}>
              {project.technologies.map((technology) => (
                <Tag accent="full-stack" key={technology}>
                  {technology}
                </Tag>
              ))}
            </div>
          </section>
        </StaggerGroup>
        <Magnetic>
          <ActionLink href="/#projects" onClick={handleBackToPortfolio} variant="secondary">
            Back to portfolio
          </ActionLink>
        </Magnetic>
      </article>
    </section>
  );
}
