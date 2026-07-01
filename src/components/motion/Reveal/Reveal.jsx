import { motion } from "motion/react";

import { useReducedMotionPreference } from "../../../hooks/useReducedMotionPreference.js";

const motionTags = {
  article: motion.article,
  aside: motion.aside,
  div: motion.div,
  li: motion.li,
  section: motion.section,
};

export function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  distance = 24,
  once = true,
  style,
  ...rest
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const Component = motionTags[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: distance }}
      transition={{
        delay: prefersReducedMotion ? 0 : delay,
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ maxWidth: "100%", minWidth: 0, ...style }}
      viewport={{ once, amount: 0.18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      {...rest}
    >
      {children}
    </Component>
  );
}
