import { useEffect, useRef } from "react";

import { useFinePointer } from "../../../hooks/useFinePointer.js";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference.js";
import styles from "./Magnetic.module.css";

export function Magnetic({ children, max = 8 }) {
  const ref = useRef(null);
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotionPreference();
  const isEnabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!isEnabled) {
      resetPosition();
    }
  }, [isEnabled]);

  function handlePointerMove(event) {
    if (!isEnabled || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * max;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * max;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function resetPosition() {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
    }
  }

  return (
    <span
      className={styles.magnetic}
      onPointerLeave={resetPosition}
      onPointerMove={handlePointerMove}
      ref={ref}
    >
      {children}
    </span>
  );
}
