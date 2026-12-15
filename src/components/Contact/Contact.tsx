import type { ReactNode } from "react";
import { CopyEmailButton } from "@/components/CopyEmailButton/CopyEmailButton";
import { EmailLink } from "@/components/EmailLink/EmailLink";
import { SITE } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { creativeHref, type Locale } from "@/i18n/config";
import styles from "./Contact.module.css";

const EMAIL_ID = "contact-email";

const SOCIALS: { name: string; href: string; external: boolean; icon: ReactNode }[] = [
  {
    name: "GitHub",
    href: SITE.github,
    external: true,
    icon: (
      <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: SITE.linkedin,
    external: true,
    icon: (
      <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
        <path d="M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85V1.15zm4.94 12.24V6.17H2.54v7.22h2.4zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.33 1.25h.01zm4.91 8.21V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.22.66 1.22 1.63v3.87h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.28 0-1.84.7-2.16 1.2v-1.03H6.24c.03.68 0 7.22 0 7.22h2.41z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: `mailto:${SITE.email}`,
    external: false,
    icon: (
      <svg
        viewBox="0 0 16 16"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <rect x="1.5" y="3" width="13" height="10" rx="2" />
        <path d="M2 4l6 5 6-5" />
      </svg>
    ),
  },
];

export function Contact({ dict, locale }: { dict: Dictionary["contact"]; locale: Locale }) {
  return (
    <section id="contact" className={styles.contact}>
      <h2 className={styles.title}>
        {dict.title[0]}
        <br />
        <span>{dict.title[1]}</span>
      </h2>
      <p className={styles.sub}>{dict.sub}</p>

      <div className={styles.actions}>
        <EmailLink label={dict.send} />
        <CopyEmailButton
          email={SITE.email}
          label={dict.copy}
          copied={dict.copied}
          failed={dict.copyFailed}
          targetId={EMAIL_ID}
        />
      </div>
      <div id={EMAIL_ID} className={styles.email}>
        {SITE.email}
      </div>

      <ul className={styles.socials} aria-label={dict.socialLabel}>
        {SOCIALS.map(({ name, href, external, icon }) => (
          <li key={name}>
            <a
              href={href}
              aria-label={name}
              title={name}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {icon}
            </a>
          </li>
        ))}
      </ul>

      {/* a plain link: after a jump to a #section, the router ignores Back from a page it opened */}
      <a className={styles.creative} href={creativeHref(locale)}>
        {dict.creativeLead} <span>{dict.creativeLink}</span>
      </a>
    </section>
  );
}
