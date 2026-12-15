import { SITE } from "@/content/site";
import styles from "./EmailLink.module.css";

/** The main call to action of the contact section and the creative page. */
export function EmailLink({ label }: { label: string }) {
  return (
    <a className={styles.button} href={`mailto:${SITE.email}`}>
      {label}
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </a>
  );
}
