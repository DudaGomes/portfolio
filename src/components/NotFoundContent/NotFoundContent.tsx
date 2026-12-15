import Link from "next/link";
import { en } from "@/content/en";
import styles from "./NotFoundContent.module.css";

export function NotFoundContent() {
  return (
    <main lang="en" className={styles.main}>
      <h1 className={styles.title}>{en.notFound.title}</h1>
      <p className={styles.back}>
        <Link href="/">{en.notFound.back}</Link>
      </p>
    </main>
  );
}
