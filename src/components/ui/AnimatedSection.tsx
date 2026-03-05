"use client";

/**
 * Reusable scroll-triggered animation wrapper.
 * Architecture agent rules applied:
 * - rendering-hoist-jsx: defaultVariants defined outside component
 * - rerender-dependencies: useInView receives primitive values (once, margin string)
 * - useReducedMotion: skips animation entirely when OS prefers reduced motion
 */

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/motion";

// Re-export all variants from lib/motion for convenient single-import usage in sections
export { fadeInUp, fadeIn, scaleIn, slideInLeft, slideInRight, staggerContainer } from "@/lib/motion";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  amount?: number;
}

export default function AnimatedSection({
  children,
  className = "",
  variants = fadeInUp,
  delay = 0,
  once = true,
  amount = 0.15,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  // rerender-dependencies: pass primitives, not inline object literal
  const isInView = useInView(ref, { once, amount });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
