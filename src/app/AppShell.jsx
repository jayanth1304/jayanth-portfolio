import { lazy, Suspense } from "react";
import { MotionConfig } from "motion/react";
import { Outlet, ScrollRestoration } from "react-router";

import { HashScroll } from "./HashScroll.jsx";
import { Footer, Header } from "../components/layout/index.js";
import { CustomCursor, ScrollProgress } from "../components/motion/index.js";
import { SceneFallback } from "../scenes/AmbientScene/SceneFallback.jsx";
import { useReducedMotionPreference } from "../hooks/useReducedMotionPreference.js";
import styles from "./AppShell.module.css";

const AmbientScene = lazy(() => import("../scenes/AmbientScene/AmbientScene.jsx"));

export function AppShell() {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <MotionConfig
      reducedMotion={prefersReducedMotion ? "always" : "never"}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.appShell}>
        <Suspense
          fallback={
            <div
              className={styles.ambientFallbackShell}
              data-ambient-scene="suspense-fallback"
              aria-hidden="true"
            >
              <SceneFallback />
            </div>
          }
        >
          <AmbientScene />
        </Suspense>
        <HashScroll />
        <ScrollProgress />
        <CustomCursor />
        <a className={styles.skipLink} data-cursor="interactive" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className={styles.main} tabIndex="-1">
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
      </div>
    </MotionConfig>
  );
}
