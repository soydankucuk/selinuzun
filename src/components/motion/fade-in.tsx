"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

const EASE_OUT_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
  distance = 20,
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
      transition={{ duration: 0.75, delay, ease: EASE_OUT_SOFT }}
      {...viewportProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate once when scrolled into view instead of on mount. */
  inView?: boolean;
};

/**
 * Parent of `StaggerItem`s. Orchestrates a soft, sequential fade-up.
 */
export function Stagger({
  children,
  className,
  delay = 0.08,
  stagger = 0.12,
  inView = false,
}: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  const viewportProps = inView
    ? { whileInView: "visible" as const, viewport: { once: true, margin: "-80px" } }
    : { animate: "visible" as const };

  return (
    <motion.div
      className={className}
      initial="hidden"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : stagger,
            delayChildren: shouldReduceMotion ? 0 : delay,
          },
        },
      }}
      {...viewportProps}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
  distance?: number;
};

export function StaggerItem({
  children,
  className,
  distance = 22,
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: EASE_OUT_SOFT },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
