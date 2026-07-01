import { motion } from "motion/react";

import { profile } from "../content/index.js";
import { ActionLink, SectionLabel } from "../components/ui/index.js";
import { Magnetic } from "../components/motion/index.js";
import { useReducedMotionPreference } from "../hooks/useReducedMotionPreference.js";
import styles from "./HeroSection.module.css";

const revealTransition = {
  duration: 0.52,
  ease: [0.22, 1, 0.36, 1],
};

const heroSummary =
  "I build full-stack applications and applied AI systems that are practical, grounded, and reliable—from React interfaces and FastAPI services to RAG workflows and developer tools.";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotionPreference();
  const revealProps = (delay = 0) => ({
    animate: { opacity: 1, y: 0 },
    initial: prefersReducedMotion ? false : { opacity: 0, y: 28 },
    transition: { ...revealTransition, delay: prefersReducedMotion ? 0 : delay },
  });

  return (
    <section className={`containerWide ${styles.hero}`} id="top" aria-labelledby="hero-title">
      <div className={styles.content}>
        <motion.div {...revealProps(0)}>
          <SectionLabel index={1}>INTRO</SectionLabel>
        </motion.div>
        <h1 className={styles.name} id="hero-title">
          <motion.span className={styles.nameSolid} {...revealProps(0.1)}>
            JAYANTH
          </motion.span>
          {" "}
          <motion.span className={styles.nameOutline} {...revealProps(0.2)}>
            PRASAD
          </motion.span>
        </h1>
        <motion.div className={styles.copy} {...revealProps(0.32)}>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.summary}>{heroSummary}</p>
          <motion.div className={styles.actions} {...revealProps(0.44)}>
            <Magnetic>
              <ActionLink href="#projects">Explore my work</ActionLink>
            </Magnetic>
            <Magnetic>
              <ActionLink href="#contact" variant="secondary">
                Contact me
              </ActionLink>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
