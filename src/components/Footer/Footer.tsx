import type { Dictionary } from "@/content/types";
import styles from "./Footer.module.css";

export function Footer({ dict }: { dict: Dictionary["footer"] }) {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Duda Gomes</span>
      <span>{dict.builtWith}</span>
    </footer>
  );
}
