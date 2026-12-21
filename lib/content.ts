/**
 * Loads and checks the JSON files in /content.
 *
 * Every check runs when the site builds, so a typo in a content file stops the
 * Vercel deploy with a message pointing at the problem instead of publishing a
 * broken page. Captains never need to edit this file.
 */
import siteJson from "@/content/site.json";
import scheduleJson from "@/content/schedule.json";

export const TEAMS = ["TUFF", "Graze"] as const;
export type TeamName = (typeof TEAMS)[number];

export type ImageRef = { src: string; alt: string };

export type SiteContent = {
  name: string;
  description: string;
  logo: ImageRef & { width: number; height: number };
  hero: {
    headline: string;
    subtext: string;
    buttonLabel: string;
    media: "image" | "video";
    /** focalPoint: which part of the photo stays in view on computers; focalPointMobile: on phones (optional). */
    image: ImageRef & { focalPoint: string; focalPointMobile?: string };
    video: { mp4: string; webm: string };
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    teams: { name: string; label: string; description: string; image: ImageRef }[];
    cta: { label: string; href: string };
  };
  contact: { email: string; instagram: string };
  photoCredits: string[];
};

export type Tournament = {
  name: string;
  startDate: string;
  endDate: string;
  location: string;
  teams: TeamName[];
};

export type Schedule = { season: string; tournaments: Tournament[] };

class ContentError extends Error {
  constructor(file: string, message: string) {
    super(`\n\n[content/${file}] ${message}\n`);
    this.name = "ContentError";
  }
}

function requireString(file: string, value: unknown, path: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new ContentError(file, `"${path}" must be a non-empty text value.`);
  }
  return value;
}

function requireImage(file: string, value: unknown, path: string): void {
  const img = (value ?? {}) as Record<string, unknown>;
  const src = requireString(file, img.src, `${path}.src`);
  if (!src.startsWith("/")) {
    throw new ContentError(file, `"${path}.src" must start with "/" (for example "/images/hero.jpg").`);
  }
  requireString(file, img.alt, `${path}.alt`);
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function requireDate(value: unknown, path: string): string {
  const s = requireString("schedule.json", value, path);
  const [y, m, d] = s.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    !ISO_DATE.test(s) ||
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    throw new ContentError("schedule.json", `"${path}" must be a real date written as YYYY-MM-DD, got "${s}".`);
  }
  return s;
}

function validateSite(raw: unknown): SiteContent {
  const f = "site.json";
  const site = raw as SiteContent;
  requireString(f, site.name, "name");
  requireString(f, site.description, "description");
  requireImage(f, site.logo, "logo");

  requireString(f, site.hero?.headline, "hero.headline");
  requireString(f, site.hero?.subtext, "hero.subtext");
  requireString(f, site.hero?.buttonLabel, "hero.buttonLabel");
  if (site.hero.media !== "image" && site.hero.media !== "video") {
    throw new ContentError(f, `"hero.media" must be "image" or "video", got "${site.hero.media}".`);
  }
  requireImage(f, site.hero.image, "hero.image");
  if (site.hero.media === "video" && !site.hero.video?.mp4 && !site.hero.video?.webm) {
    throw new ContentError(f, `"hero.media" is "video" but neither "hero.video.mp4" nor "hero.video.webm" is set.`);
  }

  requireString(f, site.about?.heading, "about.heading");
  if (!Array.isArray(site.about.paragraphs) || site.about.paragraphs.length === 0) {
    throw new ContentError(f, `"about.paragraphs" must be a list with at least one paragraph.`);
  }
  site.about.paragraphs.forEach((p, i) => requireString(f, p, `about.paragraphs[${i}]`));
  site.about.teams.forEach((t, i) => {
    requireString(f, t.name, `about.teams[${i}].name`);
    requireString(f, t.label, `about.teams[${i}].label`);
    requireString(f, t.description, `about.teams[${i}].description`);
    requireImage(f, t.image, `about.teams[${i}].image`);
  });
  return site;
}

function validateSchedule(raw: unknown): Schedule {
  const f = "schedule.json";
  const schedule = raw as Schedule;
  requireString(f, schedule.season, "season");
  if (!Array.isArray(schedule.tournaments)) {
    throw new ContentError(f, `"tournaments" must be a list (use [] for none).`);
  }
  schedule.tournaments.forEach((t, i) => {
    const where = `tournaments[${i}]${typeof t?.name === "string" ? ` ("${t.name}")` : ""}`;
    requireString(f, t.name, `${where}.name`);
    requireString(f, t.location, `${where}.location`);
    const start = requireDate(t.startDate, `${where}.startDate`);
    const end = requireDate(t.endDate, `${where}.endDate`);
    if (end < start) {
      throw new ContentError(f, `${where}: "endDate" (${end}) is before "startDate" (${start}).`);
    }
    if (!Array.isArray(t.teams) || t.teams.length === 0) {
      throw new ContentError(f, `${where}.teams must list at least one team, e.g. ["TUFF"].`);
    }
    t.teams.forEach((team) => {
      if (!TEAMS.includes(team)) {
        throw new ContentError(
          f,
          `${where}.teams contains "${team}". Allowed values: ${TEAMS.map((x) => `"${x}"`).join(", ")} (capitalization matters).`,
        );
      }
    });
  });
  return {
    ...schedule,
    tournaments: [...schedule.tournaments].sort((a, b) => a.startDate.localeCompare(b.startDate)),
  };
}

export const site: SiteContent = validateSite(siteJson);
export const schedule: Schedule = validateSchedule(scheduleJson);

/** "2027-01-23" + "2027-01-24" → "Jan 23 – 24, 2027". Dates are treated as calendar days, never shifted by time zone. */
export function formatDateRange(startDate: string, endDate: string): string {
  const toUtc = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  };
  const fmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return startDate === endDate ? fmt.format(toUtc(startDate)) : fmt.formatRange(toUtc(startDate), toUtc(endDate));
}

/** Today's date in Austin as YYYY-MM-DD. */
export function todayInAustin(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
