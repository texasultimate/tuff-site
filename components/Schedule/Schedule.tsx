import { cacheLife } from "next/cache";
import { formatDateRange, isTbd, schedule, todayInAustin } from "@/lib/content";
import styles from "./Schedule.module.css";

type Props = { id: string };

/**
 * Rendered from content/schedule.json. Cached for about a day, so tournaments
 * move to "Completed" on their own without a redeploy.
 */
export async function Schedule({ id }: Props) {
  "use cache";
  cacheLife("days");

  const today = todayInAustin(new Date());
  const { season, tournaments } = schedule;

  return (
    <section id={id} className={`${styles.schedule} on-dark`} aria-labelledby={`${id}-heading`}>
      <div className="container">
        <p className="eyebrow">Tournament schedule</p>
        <h2 id={`${id}-heading`} className={styles.heading}>
          {season} season
        </h2>

        {tournaments.length === 0 ? (
          <p className={styles.empty}>The schedule for this season hasn&apos;t been posted yet. Check back soon.</p>
        ) : (
          <ol className={styles.list}>
            {tournaments.map((t) => {
              const tbd = isTbd(t);
              const past = !tbd && t.endDate < today;
              return (
                <li key={`${t.startDate}-${t.name}`} className={styles.row} data-past={past}>
                  <p className={styles.date} data-tbd={tbd}>
                    {tbd ? (
                      formatDateRange(t.startDate, t.endDate)
                    ) : (
                      <time dateTime={t.startDate}>{formatDateRange(t.startDate, t.endDate)}</time>
                    )}
                  </p>
                  <div className={styles.event}>
                    <h3 className={styles.name}>{t.name}</h3>
                    <p className={styles.location}>{t.location}</p>
                  </div>
                  <div className={styles.meta}>
                    <ul className={styles.teams} aria-label="Teams attending">
                      {t.teams.map((team) => (
                        <li key={team} className={styles.badge} data-team={team}>
                          {team}
                        </li>
                      ))}
                    </ul>
                    {past && <span className={styles.status}>Completed</span>}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
