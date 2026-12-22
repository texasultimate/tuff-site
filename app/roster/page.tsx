import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/PageBanner/PageBanner";
import { roster } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Roster",
  description: "Players, captains, and coaches of Texas Men's Ultimate.",
};

export default function RosterPage() {
  const { banner, players, coaches, photos } = roster;

  return (
    <>
      <PageBanner title="Roster" image={banner} />

      <div className={`container ${styles.body}`}>
        <section className={styles.players} aria-labelledby="players-heading">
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
          <section className={styles.coachesSection} aria-labelledby="coaches-heading">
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

        {photos.length > 0 && (
          <div className={styles.photos}>
            {photos.map((img) => (
              <div key={img.src} className={styles.photo}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 40rem"
                  className={styles.photoImg}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
