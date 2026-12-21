import Link from "next/link";
import styles from "./PlaceholderPage.module.css";

type Props = {
  title: string;
  /** One sentence on what this page will hold once it's built. */
  summary: string;
};

export function PlaceholderPage({ title, summary }: Props) {
  return (
    <>
      <header className={`${styles.banner} on-dark`}>
        <div className="container">
          <p className="eyebrow">Texas Men&apos;s Ultimate</p>
          <h1 className={styles.title}>{title}</h1>
        </div>
      </header>
      <section className={`container ${styles.body}`}>
        <p className={styles.soon}>Coming soon</p>
        <p className={styles.summary}>{summary}</p>
        <Link href="/" className="button">
          Back to home
        </Link>
      </section>
    </>
  );
}
