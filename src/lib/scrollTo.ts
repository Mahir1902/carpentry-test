/**
 * MIN-01: Extracted from 7 duplicated locations across the codebase.
 * Centralised smooth scroll helper — respects prefers-reduced-motion.
 */
export function scrollTo(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
}
