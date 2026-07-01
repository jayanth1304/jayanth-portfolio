import {
  AboutEducationSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  ResearchSection,
  SkillsSection,
  WorkSection,
} from "../../sections/index.js";
import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <div className={styles.home}>
      <HeroSection />
      <AboutEducationSection />
      <WorkSection />
      <ResearchSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </div>
  );
}
