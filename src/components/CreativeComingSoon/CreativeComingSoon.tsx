import Link from "next/link";
import { EmailLink } from "@/components/EmailLink/EmailLink";
import { Footer } from "@/components/Footer/Footer";
import { PillNav } from "@/components/PillNav/PillNav";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { getDictionary } from "@/content";
import { availableLocales, homeHref, type Locale } from "@/i18n/config";
import styles from "./CreativeComingSoon.module.css";

export function CreativeComingSoon({ locale }: { locale: Locale }) {
  const { creative, footer, nav } = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} />
      <PillNav locale={locale} labels={nav} page="creative" locales={availableLocales()} />
      <main className={styles.main}>
        <div className={styles.label}>{creative.label}</div>
        <h1 className={styles.title}>
          {creative.title[0]}
          <br />
          <span>{creative.title[1]}</span>
        </h1>
        <p className={styles.body}>{creative.body}</p>
        <EmailLink label={creative.email} />
        <Link className={styles.back} href={homeHref(locale)}>
          {creative.back}
        </Link>
      </main>
      <Footer dict={footer} />
    </>
  );
}
