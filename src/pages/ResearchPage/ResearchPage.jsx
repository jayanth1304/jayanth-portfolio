import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

import { getResearchBySlug } from "../../content/index.js";
import { Magnetic, Reveal, StaggerGroup } from "../../components/motion/index.js";
import { ActionLink, SectionLabel, StatusBadge, Tag } from "../../components/ui/index.js";
import styles from "./ResearchPage.module.css";

export function ResearchPage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const researchItem = getResearchBySlug(slug);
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

  if (!researchItem) {
    return (
      <section className={`containerNarrow sectionSpacing ${styles.research}`} aria-labelledby="research-title">
        <div className={`surface ${styles.pagePanel}`}>
          <SectionLabel accent="research">Research route</SectionLabel>
          <h1 id="research-title">Research item not found</h1>
          <p>No research item matches this route.</p>
          <ActionLink variant="secondary" to="/">
            Return home
          </ActionLink>
        </div>
      </section>
    );
  }

  return (
    <section className={`container sectionSpacing ${styles.research}`} aria-labelledby="research-title">
      <article className={`surface ${styles.pagePanel}`}>
        <Reveal>
          <SectionLabel accent="research">Research</SectionLabel>
        </Reveal>
        <Reveal className={styles.headingGroup} delay={0.08}>
          <h1 id="research-title">{researchItem.title}</h1>
          <StatusBadge status={researchItem.status} />
        </Reveal>
        <Reveal as="p" className={styles.summary} delay={0.14}>
          {researchItem.summary}
        </Reveal>
        {researchItem.status === "research-in-progress" ? (
          <Reveal as="p" className={styles.inProgressNotice} delay={0.18}>
            This research is ongoing and is not represented as a finished system.
          </Reveal>
        ) : null}
        <StaggerGroup className={styles.detailGrid}>
          <section className={styles.detailBlock} aria-labelledby="research-problem-title">
            <h2 id="research-problem-title">Problem</h2>
            <p>{researchItem.problem}</p>
          </section>
          <section className={styles.detailBlock} aria-labelledby="research-contributions-title">
            <h2 id="research-contributions-title">Contributions</h2>
            <ul>
              {researchItem.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </section>
          {researchItem.outcomes.length > 0 ? (
            <section className={styles.detailBlock} aria-labelledby="research-outcomes-title">
              <h2 id="research-outcomes-title">Outcomes</h2>
              <ul>
                {researchItem.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className={styles.detailBlock} aria-labelledby="research-tech-title">
            <h2 id="research-tech-title">Technologies</h2>
            <div className={styles.tags}>
              {researchItem.technologies.map((technology) => (
                <Tag accent="research" key={technology}>
                  {technology}
                </Tag>
              ))}
            </div>
          </section>
        </StaggerGroup>
        <Magnetic>
          <ActionLink href="/#research" onClick={handleBackToPortfolio} variant="secondary">
            Back to portfolio
          </ActionLink>
        </Magnetic>
      </article>
    </section>
  );
}
