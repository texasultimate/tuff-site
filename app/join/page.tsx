import type { Metadata } from "next";
import { join, site } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Join Texas Men's Ultimate: high school seniors can visit and practice with us, and new players have a spot on Graze, no tryout needed.",
};

export default function JoinPage() {
  const mailto = `mailto:${site.contact.email}`;

  return (
    <>
      <header className={`${styles.banner} on-dark`}>
        <div className="container">
          <p className="eyebrow">Texas Men&apos;s Ultimate</p>
          <h1 className={styles.title}>Join</h1>
          <p className={styles.intro}>{join.intro}</p>
        </div>
      </header>

      <div className={`container ${styles.halves}`}>
        {join.sections.map((s, i) => (
          <section key={s.title} className={styles.half} aria-labelledby={`join-${i}`}>
            <p className={styles.eyebrow}>{s.eyebrow}</p>
            <h2 id={`join-${i}`} className={styles.halfTitle}>
              {s.title}
            </h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a href={mailto} className={`button ${styles.cta}`}>
              {s.cta}
            </a>
          </section>
        ))}
      </div>

      <p className={`container ${styles.email}`}>
        Email us at <a href={mailto}>{site.contact.email}</a>
      </p>
    </>
  );
}
