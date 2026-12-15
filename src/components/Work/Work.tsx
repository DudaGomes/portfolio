import { ProjectShowcase } from "@/components/ProjectShowcase/ProjectShowcase";
import shots from "@/content/shots.json";
import { PROJECT_LINKS } from "@/content/site";
import type { Dictionary } from "@/content/types";
import styles from "./Work.module.css";

const twoDigits = (n: number) => String(n).padStart(2, "0");

export function Work({ dict }: { dict: Dictionary["work"] }) {
  const { resultLabel, visit, scrollHint } = dict;
  return (
    <section id="work" className={styles.work}>
      <header className={styles.head}>
        <div>
          <div className={styles.label}>{dict.label}</div>
          <h2 className={styles.title}>
            {dict.title[0]}
            <br />
            {dict.title[1]}
          </h2>
          <div className={styles.note}>{dict.note}</div>
        </div>
        <p className={styles.intro}>{dict.intro}</p>
      </header>

      {dict.projects.map((project, index) => (
        <ProjectShowcase
          key={project.slug}
          project={project}
          counter={`${twoDigits(index + 1)} / ${twoDigits(dict.projects.length)}`}
          link={PROJECT_LINKS[project.slug]}
          shot={shots[project.slug]}
          labels={{ resultLabel, visit, scrollHint }}
        />
      ))}

      <div className={styles.soon}>
        {dict.soon.map(({ label, title, body, tone }) => (
          <div key={title} className={styles.card}>
            <div className={styles.cardLabel} data-tone={tone}>
              {label}
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
