import Link from "next/link";
import { homeHref, type Locale } from "@/i18n/config";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className={styles.topbar}>
      <Link className={styles.logo} href={homeHref(locale)}>
        duda gomes<span className={styles.star}>*</span>
      </Link>
    </header>
  );
}
