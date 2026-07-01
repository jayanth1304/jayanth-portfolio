import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

import { MobileMenu } from "../MobileMenu/MobileMenu.jsx";
import styles from "./Header.module.css";

const navItems = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#research", id: "research", label: "Research" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#skills", id: "skills", label: "Skills" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Header() {
  const headerRef = useRef(null);
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("");
  const isHome = location.pathname === "/";
  const currentActiveSection = isHome ? activeSection : "";

  useEffect(() => {
    const header = headerRef.current;
    let isActive = true;
    let trigger;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (!isActive) {
          return;
        }

        gsap.registerPlugin(ScrollTrigger);
        trigger = ScrollTrigger.create({
          onEnter: () => header?.classList.add(styles.scrolled),
          onLeaveBack: () => header?.classList.remove(styles.scrolled),
          start: "top -24",
        });
      },
    );

    return () => {
      isActive = false;
      trigger?.kill();
    };
  }, []);

  useEffect(() => {
    if (!isHome) {
      return undefined;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    let frame = 0;

    function selectActiveSection() {
      const viewportTarget = window.innerHeight * 0.42;
      const visibleEntries = sections
        .map((section) => {
          const rect = section.getBoundingClientRect();
          const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
          const intersectionRatio = Math.max(0, visibleHeight) / Math.max(1, rect.height);
          const sectionAnchor = rect.top + Math.min(rect.height * 0.42, window.innerHeight * 0.34);

          return {
            distance: Math.abs(sectionAnchor - viewportTarget),
            id: section.id,
            intersectionRatio,
          };
        })
        .filter((entry) => entry.intersectionRatio >= 0.08)
        .sort((first, second) => {
          const distanceDelta = first.distance - second.distance;

          if (Math.abs(distanceDelta) > 40) {
            return distanceDelta;
          }

          return second.intersectionRatio - first.intersectionRatio;
        });

      setActiveSection((current) => {
        const next = visibleEntries[0]?.id ?? "";

        return current === next ? current : next;
      });
    }

    function requestSelection() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(selectActiveSection);
    }

    const observer = new IntersectionObserver(
      requestSelection,
      {
        rootMargin: "-12% 0px -35% 0px",
        threshold: [0.08, 0.18, 0.32, 0.5, 0.68],
      },
    );

    sections.forEach((section) => observer.observe(section));
    requestSelection();
    window.addEventListener("scroll", requestSelection, { passive: true });
    window.addEventListener("resize", requestSelection);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", requestSelection);
      window.removeEventListener("resize", requestSelection);
    };
  }, [isHome]);

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={styles.inner}>
        <a
          className={styles.brand}
          data-cursor="interactive"
          href="/#top"
          aria-label="Jayanth Prasad home"
        >
          <span className={styles.mark} aria-hidden="true">
            JP
          </span>
          <span className={styles.name}>Jayanth Prasad</span>
        </a>
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              aria-current={currentActiveSection === item.id ? "location" : undefined}
              data-cursor="interactive"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
