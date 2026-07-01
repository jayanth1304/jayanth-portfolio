import { useEffect, useRef, useState } from "react";

import { useFinePointer } from "../../../hooks/useFinePointer.js";
import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference.js";
import styles from "./CustomCursor.module.css";

export function CustomCursor() {
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotionPreference();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const frameRef = useRef(null);
  const interactiveRef = useRef(false);
  const visibleRef = useRef(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const ringRefPosition = useRef({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const isEnabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    document.documentElement.classList.toggle("custom-cursor-enabled", isEnabled);

    return () => {
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, [isEnabled]);

  useEffect(() => {
    if (!isEnabled) {
      return undefined;
    }

    function applyPosition() {
      ringRefPosition.current.x += (targetRef.current.x - ringRefPosition.current.x) * 0.18;
      ringRefPosition.current.y += (targetRef.current.y - ringRefPosition.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetRef.current.x}px, ${targetRef.current.y}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringRefPosition.current.x}px, ${ringRefPosition.current.y}px, 0)`;
      }

      frameRef.current = requestAnimationFrame(applyPosition);
    }

    function handlePointerMove(event) {
      targetRef.current = { x: event.clientX, y: event.clientY };

      if (!visibleRef.current) {
        ringRefPosition.current = { x: event.clientX, y: event.clientY };
        visibleRef.current = true;
        setIsVisible(true);
      }

      const interactiveTarget = event.target.closest(
        'a, button, [data-cursor="interactive"]',
      );
      const formTarget = event.target.closest("input, textarea, select, [contenteditable]");
      const nextIsInteractive = Boolean(interactiveTarget && !formTarget);

      if (interactiveRef.current !== nextIsInteractive) {
        interactiveRef.current = nextIsInteractive;
        setIsInteractive(nextIsInteractive);
      }
    }

    function handlePointerLeave() {
      visibleRef.current = false;
      setIsVisible(false);
    }

    function handlePointerEnter() {
      visibleRef.current = true;
      setIsVisible(true);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        visibleRef.current = false;
        setIsVisible(false);
      }
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.documentElement.addEventListener("pointerenter", handlePointerEnter);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    frameRef.current = requestAnimationFrame(applyPosition);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      document.documentElement.removeEventListener("pointerenter", handlePointerEnter);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [isEnabled]);

  if (!isEnabled) {
    return null;
  }

  return (
    <>
      <span
        className={`${styles.dot} ${isVisible ? styles.visible : ""}`}
        data-cursor-part="dot"
        ref={dotRef}
        aria-hidden="true"
      />
      <span
        className={`${styles.ring} ${isVisible ? styles.visible : ""} ${
          isInteractive ? styles.interactive : ""
        }`}
        data-cursor-part="ring"
        ref={ringRef}
        aria-hidden="true"
      />
    </>
  );
}
