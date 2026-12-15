import { Section, SectionTitle } from "@/components/Section/Section";
import type { Dictionary } from "@/content/types";
import styles from "./Skills.module.css";

export function Skills({ dict }: { dict: Dictionary["skills"] }) {
  const { main, cards } = dict;
  return (
    <Section id="skills" label={dict.label} className={styles.skills}>
      <header className={styles.head}>
        <SectionTitle lines={dict.title} />
        <p className={styles.intro}>{dict.intro}</p>
      </header>

      <div className={styles.grid}>
        <article className={`${styles.card} ${styles.main}`}>
          <h3 className={styles.heading} data-tone="coral">
            {main.heading}
          </h3>
          <ul className={styles.list}>
            {main.items.map(({ name, desc }) => (
              <li key={name}>
                <b>{name}</b>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
          <div className={styles.note}>{main.note}</div>
        </article>

        {cards.map(({ heading, tone, chips, body }) => (
          <article key={heading} className={styles.card}>
            <h3 className={styles.heading} data-tone={tone}>
              {heading}
            </h3>
            <ul className={styles.chips}>
              {chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <p className={styles.body}>{body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
