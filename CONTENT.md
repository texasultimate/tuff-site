# Updating the site (for captains)

You never need to touch React code to update the site. Everything a captain normally changes lives in two files in the `content/` folder, plus photos in `public/images/`.

**Easiest way to edit:** open the file on GitHub, click the pencil icon, make your change, and click **Commit changes**. Vercel rebuilds the site automatically, and it's live within a couple of minutes.

If your edit has a mistake (a missing comma, a misspelled team name, a bad date), the Vercel build **fails and the live site stays as it was**. The build log says which file and which entry to fix.

---

## Tournament schedule: `content/schedule.json`

```json
{
  "season": "2026–27",
  "tournaments": [
    {
      "name": "Example Invite",
      "startDate": "2027-01-23",
      "endDate": "2027-01-24",
      "location": "Austin, TX",
      "teams": ["TUFF", "Graze"]
    }
  ]
}
```

| Field | What to write |
|---|---|
| `season` | Shown as the section heading, e.g. `"2026–27"` → "2026–27 Season". |
| `name` | Tournament name. |
| `startDate`, `endDate` | `YYYY-MM-DD`. For a one-day event, use the same date for both. If the dates aren't set yet, write `"TBD"` for **both**; it shows as "Dates TBD". |
| `location` | City and state, e.g. `"Austin, TX"`, or `"TBD"`. |
| `teams` | `["TUFF"]`, `["Graze"]`, or `["TUFF", "Graze"]`, or `["TBD"]`. Capitalization matters. |

- Tournaments appear in the order you write them, so keep them in schedule order (e.g. conferences and regionals before Nationals, even if their dates are TBD).
- Once a tournament's end date has passed, it's automatically marked **Completed** (the homepage refreshes daily).
- To add a tournament, copy an existing `{ ... }` block, paste it after a comma, and edit it. Every block except the last needs a comma after its closing `}`.
- To show "schedule coming soon", use `"tournaments": []`.

## Club info and homepage text: `content/site.json`

| Field | Controls |
|---|---|
| `name`, `description` | Site name, and the description used by search engines and link previews. |
| `logo` | Path to the logo in `public/images/`, its alt text, and its width/height in pixels. |
| `hero.headline`, `hero.subtext`, `hero.buttonLabel` | Text on the angled panel at the top of the homepage. |
| `hero.media` | `"image"` or `"video"`. |
| `hero.image.src`, `.alt` | Hero photo and its description for screen readers. |
| `hero.image.focalPoint` | Which part of the photo stays in view on computer screens when it's cropped (`"left top"`, `"center"`, `"70% 40%"`, etc.). `"left top"` pushes the subject right, away from the text panel. |
| `hero.image.focalPointMobile` | The same, for phones and upright tablets, which crop away most of the width. Point it at the main subject's face (e.g. `"62% top"`). Optional. |
| `hero.video.mp4`, `hero.video.webm` | Hero video files in `public/videos/` (leave `webm` as `""` if you only have an mp4). |
| `about.*` | The "About the club" section: heading, paragraphs, and the TUFF/Graze cards. |
| `contact.email`, `contact.instagram` | Footer links. |
| `photoCredits` | Credit lines shown in the footer. Set to `[]` once every photo is the team's own. |

## Alumni Weekend page: `content/alumni.json`

| Field | Controls |
|---|---|
| `dates`, `location` | Shown under the page title, e.g. `"January 22–24, 2027"`. Plain text, so write it however you like. |
| `intro` | Paragraphs at the top of the page. |
| `attendanceForm.label`, `.url`, `.note` | The RSVP button text, the Google Form link, and the line shown above the button. |
| `attendanceForm.embedUrl` | Leave as `""` to show a button. To show the form directly on the page instead, set it to the form link with `?embedded=true` at the end. This only works if the form doesn't require Google sign-in. |
| `timeline` | One `{ ... }` block per event, in order: `day` (events with the same `day` are grouped together), `time`, `title`, `description`, and an optional `link` with `label` and `url`. |
| `extras` | The highlighted box below the schedule. |

## History page: `content/history.json`

| Field | Controls |
|---|---|
| `intro` | The paragraph under the page title. |
| `stats` | The number cards at the top: each has a `value` (e.g. `"30"`) and a `label`. Update these after each season. |
| `eras` | The history sections, each with a `title` and a list of `paragraphs`. |
| `results` | TUFF's year-by-year table, newest first. Add a new season at the **top**: `{ "year": 2027, "regionals": "2nd", "nationals": "T-5th" },` (the year has no quotes). A regional `"1st"` is highlighted automatically. |
| `earlierNationals` | The pre-2002 Nationals finishes shown below the table. |

## Roster page: `content/roster.json`

Each player looks like `{ "first": "Zach", "last": "White", "number": 7 }`. The number has no quotes. For a captain, add `"captain": true` and the site shows an `*` next to their name. List players in any order: the page always sorts them by jersey number. Two players with the same number will stop the deploy. `coaches` is a list of names, shown in the order you write them.

## Join page: `content/join.json`

`intro` is the line under the page title. `sections` holds the two side-by-side halves, each with an `eyebrow` (small orange label), a `title`, `paragraphs`, and `cta` (the button text). Both buttons open an email to the address in `site.json`.

The Calendar tab currently goes to the schedule on the homepage. That's set in `next.config.ts` and `lib/navigation.ts`.

## Photos and video

Put files in `public/images/` (or `public/videos/`) and point to them from `site.json` as `/images/filename.jpg`. To swap a photo, give the new file a **new name** and update the path in `site.json`. Reusing the old name works too, but browsers and the image cache may keep showing the old photo for a few hours.

| File | Size | Notes |
|---|---|---|
| `images/logo.svg` (or `.png`) | ~140×44 display size; SVG preferred, PNG at 3× (420×132) with transparent background | If you use a PNG, update `logo.src`, `width`, `height` in `site.json`. |
| `images/hero.jpg` | 2400×1350 (16:9), under ~800 KB | The panel covers the lower-left; keep the action center or right. |
| `images/team-tuff.jpg`, `images/team-graze.jpg` | 1600×1067 (3:2) | One photo per team for the About cards. |
| `images/og-image.jpg` | 1200×630 | Preview image when the site link is texted or posted. |
| `videos/hero.mp4` | 1920×1080 or 1280×720, H.264, 10–20 s seamless loop, no audio, under ~4 MB | Then set `hero.media` to `"video"`. The hero image is still used as the fallback. |

Always write a short, specific `alt` for each photo (what's happening, not "image of").

## Page header photos (`banner` in roster.json, join.json, history.json, alumni.json)

Each of those pages has a `banner` with `src` and `alt`, plus optional framing settings for computer screens:

| Field | Controls |
|---|---|
| `focalPoint` / `focalPointMobile` | Which part of the photo stays in view, as left/right then up/down, e.g. `"50% 30%"`. |
| `width` | How much of the header the photo covers, from the right edge (default `65`). Bigger shows more of the photo. |
| `fade` | How far into the photo the dark fade reaches, as a % of the photo (default `100`). Smaller means less of the photo is darkened. |
| `zoom` / `zoomOrigin` | Zoom in (e.g. `1.25`), anchored at `zoomOrigin` (e.g. `"0% 30%"` zooms toward the right). |
| `fit` | `"contain"` shows the whole photo at full header height against the right edge, with `fade` as the % of the photo that fades in on its left (Roster and History use this). |
| `height` | The header's height on computers: a number in rem (16px each), or a CSS length as text. Roster uses `"calc(25.7vw + 18rem)"` so the header grows with screen width and the title stays below everyone's faces. |
| `fadeFrom` | `"bottom"` darkens upward from the bottom edge, behind the title, instead of from the left. `fade` is then the % of the header height it covers. |

Numbers go without quotes. The three photos beside the roster table are the `photos` list in `roster.json`.

### Scholarship box (`scholarship` in join.json)

The dark box under the two Join halves. Edit `title`, `paragraphs`, the three `facts` (big number plus label), and `contact`. Delete the whole `scholarship` block to hide the box.
