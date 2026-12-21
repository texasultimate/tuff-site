"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/navigation";
import styles from "./Nav.module.css";

// The first half of the tabs go left of the logo, the rest go right.
const SPLIT = Math.ceil(NAV_LINKS.length / 2);
const LEFT_LINKS = NAV_LINKS.slice(0, SPLIT);
const RIGHT_LINKS = NAV_LINKS.slice(SPLIT);

type Props = {
  logo: { src: string; alt: string; width: number; height: number };
};

export function Nav({ logo }: Props) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // The menu remembers which page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuOpen = openOn === pathname;

  // On the homepage the bar is see-through until the hero's sentinel scrolls under it.
  const [pastHeroTop, setPastHeroTop] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) return;
    const sentinel = document.querySelector("[data-nav-sentinel]");
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setPastHeroTop(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const transparent = isHome && !pastHeroTop && !menuOpen;

  return (
    <header className={`${styles.nav} on-dark`} data-transparent={transparent}>
      <nav className={styles.inner} aria-label="Main">
        <Link href="/" className={styles.logo}>
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            unoptimized={logo.src.endsWith(".svg")}
            preload
          />
        </Link>

        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          onClick={() => setOpenOn(menuOpen ? null : pathname)}
        >
          <span className={styles.menuIcon} aria-hidden="true" data-open={menuOpen}>
            <span />
            <span />
            <span />
          </span>
          <span className="visually-hidden">Menu</span>
        </button>

        {/* On computers the tabs sit in two groups on either side of the centered logo;
            on phones this wrapper becomes the drop-down menu. */}
        <div id="primary-menu" className={styles.menu} data-open={menuOpen}>
          {[LEFT_LINKS, RIGHT_LINKS].map((group, i) => (
            <ul key={i} className={`${styles.links} ${i === 0 ? styles.linksLeft : styles.linksRight}`}>
              {group.map(({ href, label }) => {
                const current = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={styles.link}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpenOn(null)}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </nav>
    </header>
  );
}
