import Link from "next/link";
import { NAV_LINKS } from "@/lib/navigation";
import { site } from "@/lib/content";
import styles from "./Footer.module.css";

export function Footer() {
  const { contact, photoCredits } = site;
  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.name}>{site.name}</p>
          <p className={styles.tagline}>TUFF &amp; Graze · UT Austin · Est. 1978</p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className={styles.links}>
          <li>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            <a href={contact.instagram}>Instagram</a>
          </li>
        </ul>
      </div>

      {photoCredits.length > 0 && (
        <div className="container">
          <p className={styles.credits}>Photos: {photoCredits.join(" · ")}</p>
        </div>
      )}
    </footer>
  );
}
