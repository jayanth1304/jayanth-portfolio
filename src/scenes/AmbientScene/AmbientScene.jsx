import { useEffect, useRef, useState } from "react";
import { PerspectiveCamera } from "three/src/cameras/PerspectiveCamera.js";
import { Raycaster } from "three/src/core/Raycaster.js";
import { Plane } from "three/src/math/Plane.js";
import { Vector2 } from "three/src/math/Vector2.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { Scene } from "three/src/scenes/Scene.js";
import { WebGLRenderer } from "three/src/renderers/WebGLRenderer.js";

import { useFinePointer } from "../../hooks/useFinePointer.js";
import { useReducedMotionPreference } from "../../hooks/useReducedMotionPreference.js";
import { createFocusSystem, getAmbientObjectCount } from "./FocusSystem.jsx";
import { SceneFallback } from "./SceneFallback.jsx";
import styles from "./AmbientScene.module.css";

function canUseWebGL() {
  if (typeof document === "undefined") {
    return false;
  }

  const canvas = document.createElement("canvas");

  return Boolean(
    window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
  );
}

function getViewportClass() {
  if (typeof window === "undefined") {
    return "desktop";
  }

  if (window.matchMedia("(max-width: 640px)").matches) {
    return "mobile";
  }

  if (window.matchMedia("(max-width: 1024px)").matches) {
    return "tablet";
  }

  return "desktop";
}

function prefersReducedData() {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

  return Boolean(connection?.saveData);
}

export default function AmbientScene() {
  const shellRef = useRef(null);
  const isFinePointer = useFinePointer();
  const prefersReducedMotion = useReducedMotionPreference();
  const [viewportClass, setViewportClass] = useState(getViewportClass);
  const [hasWebGL] = useState(canUseWebGL);
  const [isReducedData] = useState(prefersReducedData);
  const [hasSceneError, setHasSceneError] = useState(false);
  const shouldUseFallback = prefersReducedMotion || isReducedData || !hasWebGL || hasSceneError;

  useEffect(() => {
    function syncViewportClass() {
      setViewportClass((current) => {
        const next = getViewportClass();

        return current === next ? current : next;
      });
    }

    window.addEventListener("resize", syncViewportClass);

    return () => window.removeEventListener("resize", syncViewportClass);
  }, []);

  useEffect(() => {
    if (shouldUseFallback || !shellRef.current) {
      return undefined;
    }

    let animationFrame;
    let isMounted = true;
    let isVisible = !document.hidden;
    let frameCount = 0;
    let qualityDegraded = false;
    let lastFrameAt = performance.now();
    let measureStartedAt = lastFrameAt;
    let elapsed = 0;
    const shell = shellRef.current;
    const scene = new Scene();
    const camera = new PerspectiveCamera(44, 1, 0.1, 100);
    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: viewportClass !== "mobile",
      powerPreference: viewportClass === "mobile" ? "low-power" : "high-performance",
    });
    const raycaster = new Raycaster();
    const pointer = new Vector2();
    const pointerPlane = new Plane(new Vector3(0, 0, 1), 0);
    const pointerHit = new Vector3();
    const focusSystem = createFocusSystem({
      disablePointer: !isFinePointer || viewportClass === "mobile",
      viewportClass,
    });

    camera.position.set(0, 0, viewportClass === "mobile" ? 7.4 : 7);
    scene.add(focusSystem.group);
    renderer.setClearAlpha(0);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, viewportClass === "mobile" ? 1.08 : 1.45),
    );
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.setAttribute("tabindex", "-1");
    shell.appendChild(renderer.domElement);

    function resize() {
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    function handlePointerMove(event) {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      if (raycaster.ray.intersectPlane(pointerPlane, pointerHit)) {
        focusSystem.setPointerHit(pointerHit);
      }
    }

    function handlePointerLeave() {
      focusSystem.clearPointerHit();
    }

    function handleVisibilityChange() {
      isVisible = !document.hidden;
      lastFrameAt = performance.now();
    }

    function handleScroll() {
      const scrollableHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      focusSystem.setScrollProgress(window.scrollY / scrollableHeight);
    }

    function render(now) {
      if (!isMounted) {
        return;
      }

      if (isVisible) {
        const delta = Math.min((now - lastFrameAt) / 1000, 0.05);

        elapsed += delta;
        focusSystem.update(delta, elapsed);
        renderer.render(scene, camera);
        frameCount += 1;

        if (!qualityDegraded && now - measureStartedAt >= 1800) {
          const fps = (frameCount * 1000) / (now - measureStartedAt);

          if (fps < (viewportClass === "mobile" ? 28 : 38)) {
            qualityDegraded = true;
            renderer.setPixelRatio(1);
          }

          measureStartedAt = now;
          frameCount = 0;
        }
      }

      lastFrameAt = now;
      animationFrame = requestAnimationFrame(render);
    }

    try {
      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);
      handleScroll();

      if (isFinePointer && viewportClass !== "mobile") {
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
      }

      animationFrame = requestAnimationFrame(render);
    } catch {
      queueMicrotask(() => setHasSceneError(true));
    }

    return () => {
      isMounted = false;
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      focusSystem.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === shell) {
        shell.removeChild(renderer.domElement);
      }
    };
  }, [isFinePointer, shouldUseFallback, viewportClass]);

  if (shouldUseFallback) {
    return (
      <div
        className={styles.sceneShell}
        data-ambient-count="0"
        data-ambient-scene="fallback"
        aria-hidden="true"
      >
        <SceneFallback />
      </div>
    );
  }

  return (
    <div
      className={styles.sceneShell}
      data-ambient-count={getAmbientObjectCount(viewportClass)}
      data-ambient-scene="webgl"
      ref={shellRef}
      aria-hidden="true"
    />
  );
}
