import { profile } from "../content/index.js";
import { ActionLink, SectionHeading } from "../components/ui/index.js";
import { Magnetic, Reveal } from "../components/motion/index.js";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const relocationText = profile.openToRelocation
    ? "Open to relocation"
    : "Relocation preference unavailable";

  return (
    <section className={`container sectionSpacing ${styles.section}`} id="contact" aria-labelledby="contact-title">
      <Reveal>
        <SectionHeading
          accent="interaction"
          eyebrow="CONTACT"
          id="contact-title"
          index={7}
          title="Let’s build something useful."
        />
      </Reveal>
      <Reveal className={`surfaceRaised ${styles.panel}`}>
        <div>
          <p className={styles.label}>Email</p>
          <a className={styles.email} data-cursor="interactive" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className={styles.meta}>
          <p>
            <span>Location</span>
            {profile.location}
          </p>
          <p>
            <span>Relocation</span>
            {relocationText}
          </p>
        </div>
        <Magnetic>
          <ActionLink href={`mailto:${profile.email}`}>Start a conversation</ActionLink>
        </Magnetic>
      </Reveal>
    </section>
  );
}
