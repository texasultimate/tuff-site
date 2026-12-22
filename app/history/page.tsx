import type { Metadata } from "next";
import { history } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "History",
  description: "Texas Men's Ultimate since 1978: 30 college Nationals appearances, the second most in D-I men's history.",
};

export default function HistoryPage() {
  const { intro, stats, eras, results, resultsNote, earlierNationals } = history;

  return (
    <>
      <header className={`${styles.banner} on-dark`}>
        <div className="container">
          <p className="eyebrow">Texas Men&apos;s Ultimate</p>
          <h1 className={styles.title}>History</h1>
          <p className={styles.intro}>{intro}</p>
        </div>
      </header>

      <section className={`${styles.stats} on-dark`} aria-label="Program by the numbers">
        <dl className={`container ${styles.statList}`}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.statLabel}>{s.label}</dt>
              <dd className={styles.statValue}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={`container ${styles.eras}`}>
        {eras.map((era) => (
          <section key={era.title} className={styles.era} aria-labelledby={slug(era.title)}>
            <h2 id={slug(era.title)} className={styles.eraTitle}>
              {era.title}
            </h2>
            {era.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </div>

      <section className={`container ${styles.results}`} aria-labelledby="results-heading">
        <h2 id="results-heading" className={styles.sectionTitle}>
          TUFF results since {results.at(-1)?.year}
        </h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Regionals</th>
                <th scope="col">Nationals</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.year}>
                  <th scope="row">{r.year}</th>
                  <td data-highlight={r.regionals === "1st"}>{r.regionals}</td>
                  <td>{r.nationals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>{resultsNote}</p>

        {earlierNationals.length > 0 && (
          <>
            <h3 className={styles.subTitle}>Earlier Nationals finishes</h3>
            <ul className={styles.earlier}>
              {earlierNationals.map((r) => (
                <li key={r.year}>
                  <span className={styles.earlierYear}>{r.year}</span> {r.finish}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
