import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner/PageBanner";
import { join, site } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Join Texas Men's Ultimate: high school seniors can visit and practice with us, and new players have a spot on Graze, no tryout needed.",
};

export default function JoinPage() {
  const mailto = `mailto:${site.contact.email}`;
  const { scholarship } = join;

  return (
    <>
      <PageBanner title="Join" image={join.banner}>
        <p className={styles.intro}>{join.intro}</p>
      </PageBanner>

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

      {scholarship && (
        <div className="container">
          <section className={`${styles.scholarship} on-dark`} aria-labelledby="scholarship-heading">
            <div className={styles.scholarshipText}>
              <p className={styles.scholarshipEyebrow}>{scholarship.eyebrow}</p>
              <h2 id="scholarship-heading" className={styles.scholarshipTitle}>
                {scholarship.title}
              </h2>
              {scholarship.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {scholarship.facts.length > 0 && (
              <dl className={styles.facts}>
                {scholarship.facts.map((x) => (
                  <div key={x.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{x.label}</dt>
                    <dd className={styles.factValue}>{x.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className={styles.coach}>
              <p className={styles.coachLead}>{scholarship.contact.lead}</p>
              <p className={styles.coachName}>
                {scholarship.contact.name}
                <span className={styles.coachRole}>{scholarship.contact.role}</span>
              </p>
              <p className={styles.coachEmail}>
                <a href={`mailto:${scholarship.contact.email}`}>{scholarship.contact.email}</a>
              </p>
              <a href={`mailto:${scholarship.contact.email}`} className={`button ${styles.coachButton}`}>
                {scholarship.contact.cta}
              </a>
            </div>
          </section>
        </div>
      )}

      <p className={`container ${styles.email}`}>
        Email us at <a href={mailto}>{site.contact.email}</a>
      </p>
    </>
  );
}
