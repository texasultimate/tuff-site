import type { Metadata } from "next";
import { roster } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Roster",
  description: "Players, captains, and coaches of Texas Men's Ultimate.",
};

export default function RosterPage() {
  const { players, coaches } = roster;

  return (
    <>
      <header className={`${styles.banner} on-dark`}>
        <div className="container">
          <p className="eyebrow">Texas Men&apos;s Ultimate</p>
          <h1 className={styles.title}>Roster</h1>
        </div>
      </header>

      <div className={`container ${styles.body}`}>
        <section aria-labelledby="players-heading">
          <h2 id="players-heading" className={styles.sectionTitle}>
            Players
          </h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col" className={styles.num}>
                    #
                  </th>
                  <th scope="col">Name</th>
                </tr>
              </thead>
              <tbody>
                {players.map((p) => (
                  <tr key={p.number}>
                    <td className={styles.num}>{p.number}</td>
                    <th scope="row">
                      {p.first} {p.last}
                      {p.captain && (
                        <>
                          <span aria-hidden="true" className={styles.star}>
                            *
                          </span>
                          <span className="visually-hidden"> (captain)</span>
                        </>
                      )}
                    </th>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note} aria-hidden="true">
            * Captain
          </p>
        </section>

        {coaches.length > 0 && (
          <section aria-labelledby="coaches-heading">
            <h2 id="coaches-heading" className={styles.sectionTitle}>
              Coaches
            </h2>
            <ul className={styles.coaches}>
              {coaches.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
