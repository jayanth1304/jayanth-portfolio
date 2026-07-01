import { useEffect, useRef } from "react";

import { getSortedExperience } from "../content/index.js";
import { ExperienceEntry, SectionHeading } from "../components/ui/index.js";
import { Reveal, StaggerGroup } from "../components/motion/index.js";
import { useReducedMotionPreference } from "../hooks/useReducedMotionPreference.js";
import styles from "./ExperienceSection.module.css";

export function ExperienceSection() {
  const sortedExperience = getSortedExperience();
  const fillRef = useRef(null);
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (!fillRef.current || !timelineRef.current) {
      return undefined;
    }

    if (prefersReducedMotion) {
      fillRef.current.style.transform = "scaleY(1)";
      return undefined;
    }

    let isActive = true;
    let tween;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (!isActive || !fillRef.current || !timelineRef.current) {
          return;
        }

        gsap.registerPlugin(ScrollTrigger);
        tween = gsap.to(fillRef.current, {
          ease: "none",
          scaleY: 1,
          scrollTrigger: {
            end: "bottom 68%",
            scrub: true,
            start: "top 78%",
            trigger: timelineRef.current,
          },
        });
      },
    );

    return () => {
      isActive = false;
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [prefersReducedMotion]);

  return (
    <section className={`container sectionSpacing ${styles.section}`} id="experience" aria-labelledby="experience-title">
      <Reveal>
        <SectionHeading
          accent="full-stack"
          eyebrow="EXPERIENCE"
          id="experience-title"
          index={5}
          intro="How I have applied these skills across product engineering, frontend development, and teaching."
          title="Experience"
        />
      </Reveal>
      <div className={`surface ${styles.timeline}`} ref={timelineRef}>
        <span className={styles.timelineFill} ref={fillRef} aria-hidden="true" />
        <StaggerGroup stagger={0.07}>
          {sortedExperience.map((entry) => (
            <ExperienceEntry entry={entry} key={entry.id} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
