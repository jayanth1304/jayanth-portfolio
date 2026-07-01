import { profile } from "../../../content/index.js";
import styles from "./Footer.module.css";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.name}>{profile.displayName}</p>
          <p className={styles.note}>Built with React and curiosity.</p>
        </div>
        <div className={styles.meta}>
          <p>{currentYear}</p>
          <a data-cursor="interactive" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
