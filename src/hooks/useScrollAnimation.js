/**
 * Shared scroll animation utilities:
 * - useScrollFadeUp: fade + translate-y on viewport enter
 * - useScrollSlideIn: slide in from left or right
 * - useParallax: scroll-linked vertical parallax offset
 */
import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";

/**
 * Returns { ref, scrollYProgress } for a container scroll range.
 * Use with useTransform to create parallax or zoom effects.
 */
export function useParallax(offset = ["start end", "end start"]) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, scrollYProgress };
}

/**
 * Reusable variants for motion components (use with whileInView).
 */
export const scrollVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),

  hiddenLeft: { opacity: 0, x: -24 },
  visibleLeft: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),

  hiddenRight: { opacity: 0, x: 24 },
  visibleRight: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),

  hiddenScale: { opacity: 0, scale: 0.95 },
  visibleScale: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      delay,
    },
  }),
};

export const viewportOnce = { once: true, amount: 0.15 };
