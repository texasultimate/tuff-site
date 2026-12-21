import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/lib/content";
import styles from "./About.module.css";

type Props = { id: string; about: SiteContent["about"] };

export function About({ id, about }: Props) {
  return (
    <section id={id} className={styles.about} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <div className="container">
        <div className={styles.intro}>
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id={`${id}-heading`} className={styles.heading}>
            {about.heading}
          </h2>
          {about.paragraphs.map((text) => (
            <p key={text} className={styles.paragraph}>
              {text}
            </p>
          ))}
        </div>

        <ul className={styles.teams}>
          {about.teams.map((team) => (
            <li key={team.name}>
              <article className={styles.team}>
                <div className={styles.photo}>
                  <Image
                    src={team.image.src}
                    alt={team.image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 600px"
                  />
                </div>
                <div className={styles.teamBody}>
                  <h3 className={styles.teamName}>
                    {team.name}
                    <span className={styles.teamLabel}>{team.label}</span>
                  </h3>
                  <p>{team.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <Link href={about.cta.href} className={`button ${styles.cta}`}>
          {about.cta.label}
        </Link>
      </div>
    </section>
  );
}
