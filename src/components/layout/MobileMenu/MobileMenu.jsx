import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import styles from "./MobileMenu.module.css";

export function MobileMenu({ items }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={styles.mobileMenu}>
      <button
        aria-controls={menuId}
        aria-expanded={isOpen}
        className={styles.menuButton}
        data-cursor="interactive"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        Menu
      </button>
      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile navigation"
            className={styles.menuPanel}
            exit={{ opacity: 0, y: -8 }}
            id={menuId}
            initial={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((item) => (
              <a
                data-cursor="interactive"
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
