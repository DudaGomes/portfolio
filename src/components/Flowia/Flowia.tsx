import type { CSSProperties } from "react";
import { FLOWIA_URL } from "@/content/site";
import type { Dictionary } from "@/content/types";
import styles from "./Flowia.module.css";
import { PlayOnView } from "./PlayOnView";

type Props = { dict: Dictionary["work"]["flowia"] };

/** The current job: what I do there, next to a made-up conversation that shows the result. */
export function Flowia({ dict }: Props) {
  return (
    <div id="flowia" className={styles.flowia}>
      <div>
        <div className={styles.label}>{dict.label}</div>
        <h3 className={styles.title}>{dict.title}</h3>
        <p className={styles.body}>{dict.body}</p>
        <ol className={styles.steps}>
          {dict.steps.map(({ name, desc }) => (
            <li key={name}>
              <b>{name}</b>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
        <div className={styles.foot}>
          <p className={styles.stat}>
            <b>{dict.stat.value}</b> {dict.stat.label}
          </p>
          <a className={styles.visit} href={FLOWIA_URL} target="_blank" rel="noopener noreferrer">
            {dict.visit}
          </a>
        </div>
      </div>
      <Demo demo={dict.demo} />
    </div>
  );
}

/** The order in which the pieces of the conversation show up. */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

function Demo({ demo }: { demo: Props["dict"]["demo"] }) {
  return (
    <PlayOnView className={styles.demo}>
      <div className={styles.window}>
        <div className={styles.bar}>
          <i aria-hidden="true" />
          <b>{demo.name}</b>
          <span>{demo.tag}</span>
        </div>

        <ol className={styles.chat}>
          {demo.turns.map(({ from, text, done }, index) => (
            <li key={text} data-from={from} style={step(index)}>
              <p>
                <span className="visually-hidden">{demo[from]}: </span>
                {text}
              </p>
              {done.length > 0 && (
                <ul className={styles.done}>
                  {done.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        {/* the conversation already says it: this is the same, seen from the CRM */}
        <div className={styles.funnel} aria-hidden="true">
          {demo.stages.map((stage) => (
            <span key={stage}>{stage}</span>
          ))}
          <b>{demo.card}</b>
        </div>
      </div>
      <div className={styles.note}>{demo.note}</div>
    </PlayOnView>
  );
}
