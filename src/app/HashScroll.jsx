import { useLayoutEffect } from "react";
import { useLocation } from "react-router";

export function HashScroll() {
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    let frame = 0;
    const retries = [];

    function scrollToHashTarget() {
      if (!hash) {
        return;
      }

      const targetId = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(targetId);

      if (!target) {
        return;
      }

      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 76;
      const offset = headerHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      const scrollTop = Math.max(0, top);

      document.documentElement.scrollTop = scrollTop;
      document.body.scrollTop = scrollTop;
      window.scrollTo({ top: scrollTop, behavior: "auto" });
    }

    function scheduleHashScroll() {
      cancelAnimationFrame(frame);
      retries.forEach((retry) => clearTimeout(retry));
      retries.length = 0;
      frame = requestAnimationFrame(() => {
        scrollToHashTarget();
        [80, 240, 600, 1200, 2000].forEach((delay) => {
          retries.push(window.setTimeout(scrollToHashTarget, delay));
        });
        document.fonts?.ready.then(scrollToHashTarget).catch(() => {});
      });
    }

    if (hash) {
      scheduleHashScroll();
    }

    window.addEventListener("hashchange", scheduleHashScroll);

    return () => {
      cancelAnimationFrame(frame);
      retries.forEach((retry) => clearTimeout(retry));
      window.removeEventListener("hashchange", scheduleHashScroll);
    };
  }, [hash, pathname]);

  return null;
}
