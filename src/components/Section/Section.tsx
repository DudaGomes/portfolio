import type { ReactNode } from "react";
import type { SectionId } from "@/i18n/config";
import styles from "./Section.module.css";

type Props = { id: SectionId; label: string; className: string; children: ReactNode };

/** The frame shared by the sections after the projects: page width, numbered label, bottom line. */
export function Section({ id, label, className, children }: Props) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className={styles.label}>{label}</div>
      {children}
    </section>
  );
}

/** A two-line section heading, with the second line dimmed. */
export function SectionTitle({ lines }: { lines: [string, string] }) {
  return (
    <h2 className={styles.title}>
      {lines[0]}
      <br />
      <span>{lines[1]}</span>
    </h2>
  );
}
