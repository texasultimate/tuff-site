/**
 * Loads and checks the JSON files in /content.
 *
 * Every check runs when the site builds, so a typo in a content file stops the
 * Vercel deploy with a message pointing at the problem instead of publishing a
 * broken page. Captains never need to edit this file.
 */
import siteJson from "@/content/site.json";
import scheduleJson from "@/content/schedule.json";
import alumniJson from "@/content/alumni.json";
import historyJson from "@/content/history.json";
import rosterJson from "@/content/roster.json";
import joinJson from "@/content/join.json";

export const TEAMS = ["TUFF", "Graze", "TBD"] as const;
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

/** Written in place of both dates when a tournament's dates aren't set yet. */
export const TBD = "TBD";
export const isTbd = (t: Tournament) => t.startDate === TBD;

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

/**
 * A page-header photo. focalPoint is a CSS object-position, e.g. "50% 30%" (left/right, then up/down).
 * On computers: width = % of the banner the photo covers (from the right), fade = % of the photo the
 * dark fade spans, zoom = how far to zoom in (1.25 = 25%), anchored at zoomOrigin.
 * fit "contain" shows the whole photo against the right edge instead of filling the width.
 * height = the banner's height on computers, in rem (16px each), or any CSS length as text.
 * fadeFrom "bottom" darkens upward from the bottom edge (behind the title) instead of from the left.
 */
export type BannerImage = ImageRef & {
  focalPoint?: string;
  focalPointMobile?: string;
  width?: number;
  fade?: number;
  zoom?: number;
  zoomOrigin?: string;
  fit?: "cover" | "contain";
  height?: number | string;
  fadeFrom?: "left" | "bottom";
};

function requireBanner(file: string, value: unknown): BannerImage {
  requireImage(file, value, "banner");
  const b = value as BannerImage;
  if (b.focalPoint !== undefined) requireString(file, b.focalPoint, "banner.focalPoint");
  if (b.focalPointMobile !== undefined) requireString(file, b.focalPointMobile, "banner.focalPointMobile");
  if (b.zoomOrigin !== undefined) requireString(file, b.zoomOrigin, "banner.zoomOrigin");
  const checkNumber = (key: "width" | "fade" | "zoom", min: number, max: number) => {
    const v = b[key];
    if (v !== undefined && (typeof v !== "number" || v < min || v > max)) {
      throw new ContentError(file, `"banner.${key}" must be a number from ${min} to ${max}, without quotes.`);
    }
  };
  if (b.fit !== undefined && b.fit !== "cover" && b.fit !== "contain") {
    throw new ContentError(file, `"banner.fit" must be "cover" or "contain".`);
  }
  checkNumber("width", 30, 100);
  checkNumber("fade", 0, 100);
  checkNumber("zoom", 1, 3);
  if (typeof b.height === "number") {
    if (b.height < 16 || b.height > 48) throw new ContentError(file, `"banner.height" must be from 16 to 48 (rem).`);
  } else if (b.height !== undefined) {
    requireString(file, b.height, "banner.height");
  }
  if (b.fadeFrom !== undefined && b.fadeFrom !== "left" && b.fadeFrom !== "bottom") {
    throw new ContentError(file, `"banner.fadeFrom" must be "left" or "bottom".`);
  }
  return b;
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
    const startTbd = t.startDate === TBD;
    const endTbd = t.endDate === TBD;
    if (startTbd !== endTbd) {
      throw new ContentError(
        f,
        `${where}: if the dates aren't set yet, write "TBD" for both "startDate" and "endDate".`,
      );
    }
    if (!startTbd) {
      const start = requireDate(t.startDate, `${where}.startDate`);
      const end = requireDate(t.endDate, `${where}.endDate`);
      if (end < start) {
        throw new ContentError(f, `${where}: "endDate" (${end}) is before "startDate" (${start}).`);
      }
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
  // Shown in the order they're written in the file (so e.g. TBD conferences can sit before Nationals).
  return schedule;
}

export type AlumniWeekend = {
  banner: BannerImage;
  dates: string;
  location: string;
  intro: string[];
  /** embedUrl: leave "" to show a button instead of embedding (needed while the form requires Google sign-in). */
  attendanceForm: { label: string; url: string; note: string; embedUrl: string };
  timeline: {
    day: string;
    time: string;
    title: string;
    description: string;
    link?: { label: string; url: string };
  }[];
  extras: { title: string; description: string };
};

function requireUrl(file: string, value: unknown, path: string): string {
  const url = requireString(file, value, path);
  if (!/^https?:\/\//.test(url)) {
    throw new ContentError(file, `"${path}" must be a full link starting with https://, got "${url}".`);
  }
  return url;
}

function validateAlumni(raw: unknown): AlumniWeekend {
  const f = "alumni.json";
  const a = raw as AlumniWeekend;
  requireBanner(f, a.banner);
  requireString(f, a.dates, "dates");
  requireString(f, a.location, "location");
  (a.intro ?? []).forEach((p, i) => requireString(f, p, `intro[${i}]`));
  requireString(f, a.attendanceForm?.label, "attendanceForm.label");
  requireUrl(f, a.attendanceForm.url, "attendanceForm.url");
  requireString(f, a.attendanceForm.note, "attendanceForm.note");
  if (a.attendanceForm.embedUrl) requireUrl(f, a.attendanceForm.embedUrl, "attendanceForm.embedUrl");
  if (!Array.isArray(a.timeline) || a.timeline.length === 0) {
    throw new ContentError(f, `"timeline" must list at least one event.`);
  }
  a.timeline.forEach((e, i) => {
    const where = `timeline[${i}]`;
    requireString(f, e.day, `${where}.day`);
    requireString(f, e.time, `${where}.time`);
    requireString(f, e.title, `${where}.title`);
    requireString(f, e.description, `${where}.description`);
    if (e.link) {
      requireString(f, e.link.label, `${where}.link.label`);
      requireUrl(f, e.link.url, `${where}.link.url`);
    }
  });
  requireString(f, a.extras?.title, "extras.title");
  requireString(f, a.extras?.description, "extras.description");
  return a;
}

export type History = {
  banner: BannerImage;
  intro: string;
  stats: { value: string; label: string }[];
  eras: { title: string; paragraphs: string[] }[];
  results: { year: number; regionals: string; nationals: string }[];
  resultsNote: string;
  earlierNationals: { year: number; finish: string }[];
};

function validateHistory(raw: unknown): History {
  const f = "history.json";
  const h = raw as History;
  requireBanner(f, h.banner);
  requireString(f, h.intro, "intro");
  (h.stats ?? []).forEach((s, i) => {
    requireString(f, s.value, `stats[${i}].value`);
    requireString(f, s.label, `stats[${i}].label`);
  });
  (h.eras ?? []).forEach((e, i) => {
    requireString(f, e.title, `eras[${i}].title`);
    e.paragraphs.forEach((p, j) => requireString(f, p, `eras[${i}].paragraphs[${j}]`));
  });
  const checkYear = (y: unknown, path: string) => {
    if (typeof y !== "number" || !Number.isInteger(y)) {
      throw new ContentError(f, `"${path}" must be a year written as a number without quotes, e.g. 2027.`);
    }
  };
  (h.results ?? []).forEach((r, i) => {
    checkYear(r.year, `results[${i}].year`);
    requireString(f, r.regionals, `results[${i}].regionals`);
    requireString(f, r.nationals, `results[${i}].nationals`);
  });
  (h.earlierNationals ?? []).forEach((r, i) => {
    checkYear(r.year, `earlierNationals[${i}].year`);
    requireString(f, r.finish, `earlierNationals[${i}].finish`);
  });
  return h;
}

export type Player = { first: string; last: string; number: number; captain?: boolean };
export type Roster = { banner: BannerImage; players: Player[]; coaches: string[]; photos: ImageRef[] };

function validateRoster(raw: unknown): Roster {
  const f = "roster.json";
  const r = raw as Roster;
  requireBanner(f, r.banner);
  (r.photos ?? []).forEach((img, i) => requireImage(f, img, `photos[${i}]`));
  const seen = new Map<number, string>();
  (r.players ?? []).forEach((p, i) => {
    requireString(f, p.first, `players[${i}].first`);
    requireString(f, p.last, `players[${i}].last`);
    if (typeof p.number !== "number" || !Number.isInteger(p.number) || p.number < 0) {
      throw new ContentError(f, `"players[${i}].number" must be a jersey number written without quotes, e.g. 7.`);
    }
    const other = seen.get(p.number);
    if (other) {
      throw new ContentError(f, `${p.first} ${p.last} and ${other} both wear #${p.number}.`);
    }
    seen.set(p.number, `${p.first} ${p.last}`);
    if (p.captain !== undefined && typeof p.captain !== "boolean") {
      throw new ContentError(f, `"players[${i}].captain" must be true or false, without quotes.`);
    }
  });
  (r.coaches ?? []).forEach((c, i) => requireString(f, c, `coaches[${i}]`));
  // Always shown in jersey-number order, whatever order the file lists them in.
  return {
    banner: r.banner,
    players: [...(r.players ?? [])].sort((a, b) => a.number - b.number),
    coaches: r.coaches ?? [],
    photos: r.photos ?? [],
  };
}

export type JoinSection = { eyebrow: string; title: string; paragraphs: string[]; cta: string };
export type Scholarship = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  facts: { value: string; label: string }[];
  contact: { lead: string; name: string; role: string; email: string; cta: string };
};
export type JoinContent = { banner: BannerImage; intro: string; sections: JoinSection[]; scholarship?: Scholarship };

function validateJoin(raw: unknown): JoinContent {
  const f = "join.json";
  const j = raw as JoinContent;
  requireBanner(f, j.banner);
  requireString(f, j.intro, "intro");
  (j.sections ?? []).forEach((s, i) => {
    requireString(f, s.eyebrow, `sections[${i}].eyebrow`);
    requireString(f, s.title, `sections[${i}].title`);
    requireString(f, s.cta, `sections[${i}].cta`);
    (s.paragraphs ?? []).forEach((p, k) => requireString(f, p, `sections[${i}].paragraphs[${k}]`));
  });
  const sch = j.scholarship;
  if (sch) {
    for (const key of ["eyebrow", "title"] as const) requireString(f, sch[key], `scholarship.${key}`);
    (sch.paragraphs ?? []).forEach((p, i) => requireString(f, p, `scholarship.paragraphs[${i}]`));
    (sch.facts ?? []).forEach((x, i) => {
      requireString(f, x.value, `scholarship.facts[${i}].value`);
      requireString(f, x.label, `scholarship.facts[${i}].label`);
    });
    for (const key of ["lead", "name", "role", "email", "cta"] as const) {
      requireString(f, sch.contact?.[key], `scholarship.contact.${key}`);
    }
    if (!/^\S+@\S+\.\S+$/.test(sch.contact.email)) {
      throw new ContentError(f, `"scholarship.contact.email" must be an email address, like "lin@cs.utexas.edu".`);
    }
  }
  return j;
}

export const site: SiteContent = validateSite(siteJson);
export const history: History = validateHistory(historyJson);
export const schedule: Schedule = validateSchedule(scheduleJson);
export const alumniWeekend: AlumniWeekend = validateAlumni(alumniJson);
export const roster: Roster = validateRoster(rosterJson);
export const join: JoinContent = validateJoin(joinJson);

/** "2027-01-23" + "2027-01-24" → "Jan 23 – 24, 2027". Dates are treated as calendar days, never shifted by time zone. */
export function formatDateRange(startDate: string, endDate: string): string {
  const toUtc = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  };
  if (startDate === TBD) return "Dates TBD";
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
