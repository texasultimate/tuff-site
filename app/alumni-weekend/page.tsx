import type { Metadata } from "next";
import type { ReactNode } from "react";
import { alumniWeekend } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Alumni Weekend",
  description: `Texas Men's Ultimate Alumni Weekend, ${alumniWeekend.dates} in ${alumniWeekend.location}. Schedule and RSVP.`,
};

function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export default function AlumniWeekendPage() {
  const { dates, location, intro, attendanceForm, timeline, extras } = alumniWeekend;

  // Group events under their day, keeping the order they're written in.
  const days: { day: string; events: typeof timeline }[] = [];
  for (const event of timeline) {
    const last = days.at(-1);
    if (last && last.day === event.day) last.events.push(event);
    else days.push({ day: event.day, events: [event] });
  }

  return (
    <>
      <header className={`${styles.banner} on-dark`}>
        <div className="container">
          <p className="eyebrow">Texas Men&apos;s Ultimate</p>
          <h1 className={styles.title}>Alumni Weekend</h1>
          <p className={styles.when}>
            {dates} · {location}
          </p>
          <a href="#rsvp" className="button">
            {attendanceForm.label}
          </a>
        </div>
      </header>

      <section className={`container ${styles.intro}`} aria-label="Introduction">
        {intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <section className={`container ${styles.schedule}`} aria-labelledby="weekend-schedule">
        <h2 id="weekend-schedule" className={styles.heading}>
          The weekend
        </h2>
        <ol className={styles.days}>
          {days.map(({ day, events }) => (
            <li key={day} className={styles.day}>
              <h3 className={styles.dayName}>{day}</h3>
              <ol className={styles.events}>
                {events.map((e) => (
                  <li key={e.title} className={styles.event}>
                    <p className={styles.time}>{e.time}</p>
                    <h4 className={styles.eventTitle}>{e.title}</h4>
                    <p className={styles.description}>{e.description}</p>
                    {e.link && (
                      <ExternalLink href={e.link.url} className={styles.eventLink}>
                        {e.link.label} →
                      </ExternalLink>
                    )}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>

        <aside className={styles.extras} aria-labelledby="extras-title">
          <h3 id="extras-title" className={styles.extrasTitle}>
            {extras.title}
          </h3>
          <p>{extras.description}</p>
        </aside>
      </section>

      <section id="rsvp" className={`${styles.rsvp} on-dark`} aria-labelledby="rsvp-heading">
        <div className="container">
          <p className="eyebrow">Coming?</p>
          <h2 id="rsvp-heading" className={styles.heading}>
            {attendanceForm.label}
          </h2>
          {attendanceForm.embedUrl ? (
            <>
              <p className={styles.rsvpNote}>
                Fill out the form below, or{" "}
                <ExternalLink href={attendanceForm.url} className={styles.inlineLink}>
                  open it in Google Forms
                </ExternalLink>
                .
              </p>
              <div className={styles.formFrame}>
                <iframe src={attendanceForm.embedUrl} title="Alumni Weekend attendance form" loading="lazy">
                  Loading…
                </iframe>
              </div>
            </>
          ) : (
            <>
              <p className={styles.rsvpNote}>{attendanceForm.note}</p>
              <ExternalLink href={attendanceForm.url} className="button">
                Open the RSVP form
              </ExternalLink>
            </>
          )}
        </div>
      </section>
    </>
  );
}
