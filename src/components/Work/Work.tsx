import { Flowia } from "@/components/Flowia/Flowia";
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
      {/* for screen readers: the section opens with the work itself */}
      <h2 className="visually-hidden">{dict.heading}</h2>

      <Flowia dict={dict.flowia} />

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
        {dict.soon.map(({ label, title, body }) => (
          <div key={title} className={styles.card}>
            <div className={styles.cardLabel}>{label}</div>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
