import { motion } from "motion/react";
import { Link } from "react-router";

import styles from "./ActionLink.module.css";

const MotionRouterLink = motion.create(Link);

const variantClasses = {
  primary: styles.primary,
  secondary: styles.secondary,
  ghost: styles.ghost,
};

const sizeClasses = {
  default: styles.default,
  compact: styles.compact,
};

export function ActionLink({
  variant = "primary",
  size = "default",
  to,
  href,
  children,
  className = "",
  ...linkProps
}) {
  const hasTo = typeof to === "string";
  const hasHref = typeof href === "string";

  if (hasTo === hasHref) {
    return null;
  }

  const classes = [
    styles.actionLink,
    variantClasses[variant] ?? variantClasses.primary,
    sizeClasses[size] ?? sizeClasses.default,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (hasTo) {
    return (
      <MotionRouterLink
        className={classes}
        data-cursor="interactive"
        to={to}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        {...linkProps}
      >
        {children}
      </MotionRouterLink>
    );
  }

  return (
    <motion.a
      className={classes}
      data-cursor="interactive"
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...linkProps}
    >
      {children}
    </motion.a>
  );
}
