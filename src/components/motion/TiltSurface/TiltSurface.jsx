import { useEffect, useRef, useState } from "react";

import { useFinePointer } from "../../../hooks/useFinePointer.js";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference.js";
import styles from "./TiltSurface.module.css";

export function TiltSurface({ children, className = "" }) {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotionPreference();
  const isEnabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!isEnabled) {
      resetTilt();
    }
  }, [isEnabled]);

  function handlePointerMove(event) {
    if (!isEnabled || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-2px)`;
    setIsActive(true);
  }

  function resetTilt() {
    if (ref.current) {
      ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
    }

    setIsActive(false);
  }

  return (
    <div
      className={[styles.tiltSurface, isActive ? styles.active : "", className]
        .filter(Boolean)
        .join(" ")}
      onBlur={resetTilt}
      onFocus={() => {
        if (isEnabled) {
          setIsActive(true);
        }
      }}
      onPointerLeave={resetTilt}
      onPointerMove={handlePointerMove}
      ref={ref}
    >
      {children}
    </div>
  );
}
