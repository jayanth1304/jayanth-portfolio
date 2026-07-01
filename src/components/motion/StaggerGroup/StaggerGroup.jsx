import { Children } from "react";
import { motion } from "motion/react";

import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference.js";
import styles from "./StaggerGroup.module.css";

export function StaggerGroup({
  children,
  className,
  itemClassName = "",
  stagger = 0.08,
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const childArray = Children.toArray(children);

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : "hidden"}
      style={{ maxWidth: "100%", minWidth: 0 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReducedMotion ? 0 : stagger,
          },
        },
      }}
      viewport={{ once: true, amount: 0.16 }}
      whileInView="visible"
    >
      {childArray.map((child, index) => (
        <motion.div
          className={[styles.item, itemClassName].filter(Boolean).join(" ")}
          key={child?.key ?? index}
          variants={{
            hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
