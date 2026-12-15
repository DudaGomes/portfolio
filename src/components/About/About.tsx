import { Section, SectionTitle } from "@/components/Section/Section";
import shots from "@/content/shots.json";
import type { Dictionary } from "@/content/types";
import styles from "./About.module.css";

export function About({ dict }: { dict: Dictionary["about"] }) {
  const photo = shots.about;
  return (
    <Section id="about" label={dict.label} className={styles.about}>
      <div className={styles.grid}>
        <div className={styles.portrait}>
          {/* not lazy: the nav jumps straight here, and the frame would still be blank */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.photo}
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={dict.photoAlt}
          />
          <div className={styles.photoTag}>{dict.photoTag}</div>
          <div className={styles.location}>{dict.location}</div>
        </div>

        <div className={styles.story}>
          <SectionTitle lines={dict.title} />
          {dict.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <ul className={styles.stats}>
            {dict.stats.map(({ value, label }) => (
              <li key={value}>
                <b>{value}</b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className={styles.notes}>
          {dict.notes.map(({ initials, name, text, status, color, dim }) => (
            <li key={name} data-dim={dim}>
              <i style={{ backgroundColor: color }} aria-hidden="true">
                {initials}
              </i>
              <div>
                <b>{name}</b>
                <p>{text}</p>
              </div>
              <em>{status}</em>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
