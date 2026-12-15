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
