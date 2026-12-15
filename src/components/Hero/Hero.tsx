import { HeroVideo } from "@/components/HeroVideo/HeroVideo";
import { RotatingWord } from "@/components/RotatingWord/RotatingWord";
import shots from "@/content/shots.json";
import type { Dictionary } from "@/content/types";
import styles from "./Hero.module.css";

export function Hero({ hero }: { hero: Dictionary["hero"] }) {
  return (
    <>
      <section id="home" className={styles.hero}>
        <div>
          <div className={styles.eyebrow}>{hero.eyebrow}</div>
          <h1 className={styles.title} aria-label={hero.ariaLabel}>
            {hero.lead}
            <RotatingWord words={hero.words} />
            {hero.tail}
          </h1>
          <div className={styles.note}>{hero.note}</div>
          <p className={styles.sub}>{hero.sub}</p>
          <div className={styles.cta}>
            <a className={styles.primary} href="#work">
              {hero.ctaWork}
            </a>
            <a className={styles.secondary} href="#contact">
              {hero.ctaContact}
            </a>
          </div>
        </div>
        <HeroVideo alt={hero.videoAlt} poster={shots.poster} />
      </section>
      <div className={styles.strip}>
        {hero.strip.map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
      </div>
    </>
  );
}
