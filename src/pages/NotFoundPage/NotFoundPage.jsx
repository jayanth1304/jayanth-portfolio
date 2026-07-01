import { ActionLink, SectionLabel } from "../../components/ui/index.js";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  return (
    <section className={`containerNarrow sectionSpacing ${styles.notFound}`} aria-labelledby="not-found-title">
      <div className={`surface ${styles.pagePanel}`}>
        <SectionLabel>404</SectionLabel>
        <h1 id="not-found-title">Page not found</h1>
        <p>
          This temporary fallback confirms unmatched routes are handled before the
          final portfolio navigation is designed.
        </p>
        <ActionLink variant="secondary" to="/">
          Return home
        </ActionLink>
      </div>
    </section>
  );
}
