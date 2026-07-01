import { education } from "../content/index.js";
import { SectionHeading, Tag } from "../components/ui/index.js";
import { Reveal } from "../components/motion/index.js";
import styles from "./AboutEducationSection.module.css";

const gmuEducation = education[0];
const aboutIntro =
  "I’m a recent MS Computer Science graduate from George Mason University with experience building production software at MC3 Solar, teaching applied generative AI and Python, and developing research-driven tools for software reliability and auditable AI. I enjoy working across the stack, especially where thoughtful interfaces, dependable APIs, and explainable AI meet.";
const monthLabels = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatMonthYear(value) {
  const [year, month] = value.split("-");
  const monthIndex = Number(month) - 1;

  return `${monthLabels[monthIndex]} ${year}`;
}

export function AboutEducationSection() {
  return (
    <section className={`container sectionSpacing ${styles.section}`} id="about" aria-labelledby="about-title">
      <Reveal>
        <SectionHeading
          accent="applied-ai"
          eyebrow="ABOUT"
          id="about-title"
          index={2}
          intro={aboutIntro}
          title="Building software from interface to intelligence."
        />
      </Reveal>
      <Reveal className={`surface ${styles.education}`}>
        <div>
          <p className={styles.label}>Education</p>
          <h3>
            {gmuEducation.degree} in {gmuEducation.field}
          </h3>
          <p>{gmuEducation.institution}</p>
          <p>{formatMonthYear(gmuEducation.startDate)} – {formatMonthYear(gmuEducation.endDate)}</p>
        </div>
        <div className={styles.coursework}>
          <p className={styles.label}>Coursework</p>
          <div className={styles.tags}>
            {gmuEducation.coursework.map((course) => (
              <Tag key={course}>{course}</Tag>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
