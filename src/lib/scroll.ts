import type { SectionId } from "@/i18n/config";

/** How far down the viewport a section's top has to be for the section to count as being viewed. */
const VIEW_LINE = 0.35;

/** `sections` are in page order, with `top` measured from the top of the document. */
export function activeSection(
  sections: { id: SectionId; top: number }[],
  scrollY: number,
  viewportHeight: number,
): SectionId {
  const line = scrollY + VIEW_LINE * viewportHeight;
  const reached = sections.filter(({ top }) => top <= line);
  return (reached.at(-1) ?? sections[0])?.id ?? "home";
}

/**
 * How far, from 0 to 1, a section taller than the viewport has been scrolled through.
 * `sectionTop` is measured from the top of the viewport.
 */
export function scrollProgress(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
): number {
  const distance = sectionHeight - viewportHeight;
  if (distance <= 0) return 0;
  // Math.max also turns the -0 of a section exactly at the top into 0
  return Math.min(1, Math.max(0, -sectionTop / distance));
}
