import { useEffect, useRef } from "react";

import styles from "./ScrollProgress.module.css";

export function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let isActive = true;
    let trigger;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (!isActive) {
          return;
        }

        gsap.registerPlugin(ScrollTrigger);
        trigger = ScrollTrigger.create({
          end: "max",
          onUpdate: (self) => {
            if (barRef.current) {
              gsap.set(barRef.current, { scaleX: self.progress });
            }
          },
          start: 0,
        });
      },
    );

    return () => {
      isActive = false;
      trigger?.kill();
    };
  }, []);

  return <div className={styles.progress} ref={barRef} aria-hidden="true" />;
}
