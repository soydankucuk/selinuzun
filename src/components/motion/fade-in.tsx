"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type FadeInProps = HTMLMotionProps<"div"> & {
  /** Delay in seconds before the animation starts. */
  delay?: number;
  /** Vertical offset (px) the element travels from. */
  distance?: number;
  /** Animate once when scrolled into view instead of on mount. */
  inView?: boolean;
};

/**
 * Subtle fade + rise entrance. Respects `prefers-reduced-motion`.
 * Wrap any block-level content; keeps parent components server-rendered.
 */
export function FadeIn({
  delay = 0,
  distance = 16,
  inView = false,
  children,
  ...props
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  const hidden = { opacity: 0, y: shouldReduceMotion ? 0 : distance };
  const visible = { opacity: 1, y: 0 };

  const viewportProps = inView
    ? { whileInView: visible, viewport: { once: true, margin: "-80px" } }
    : { animate: visible };

  return (
    <motion.div
      initial={hidden}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...viewportProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}
