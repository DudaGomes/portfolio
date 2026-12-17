import { Section, SectionTitle } from "@/components/Section/Section";
import type { Dictionary, Track } from "@/content/types";
import styles from "./Journey.module.css";

const TRACKS: Track[] = ["dev", "cre", "edu"];

export function Journey({ dict }: { dict: Dictionary["journey"] }) {
  return (
    <Section id="journey" label={dict.label} className={styles.journey}>
      <header className={styles.head}>
        <SectionTitle lines={dict.title} />
        <ul className={styles.legend}>
          {TRACKS.map((track) => (
            <li key={track} data-track={track}>
              {dict.legend[track]}
            </li>
          ))}
        </ul>
      </header>

      <ol className={styles.timeline}>
        {dict.items.map(({ when, track, current, title, body, chips }) => (
          <li key={title} data-track={track} data-current={current}>
            <div className={styles.when}>{when}</div>
            <h3>{title}</h3>
            {/* for screen readers: the dot says it in color */}
            <div className="visually-hidden">{dict.legend[track]}</div>
            <p>{body}</p>
            <ul className={styles.chips}>
              {chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
