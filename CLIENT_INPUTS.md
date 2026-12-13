# Client inputs

Values the website needs from the owner. Until a value arrives, the element that needs it is **hidden**, never shown in
brackets (site audit, 2026-12-01). The build fails if a bracketed placeholder ever reaches a page
(`scripts/content-guard.mjs`). When a value arrives, add it where the "Where" column says and delete the row.

## Hidden until confirmed

| # | What | Where it shows once filled in |
|---|---|---|
| 1 | App Store and Play Store links for the Bharosa app | `src/content/highlights/03-bharosa-app.md` (`show: false` until then). The home "What's new" section is off since the audit. |
| 2 | Kothapet: opening year | `src/pages/about.astro`, "Our story" (label left empty) |
| 3 | Kothapet: number of beds; family visit schedule; the daily routine | `src/pages/kothapet.astro`, hero facts and "A day at Kothapet" |
| 4 | Achampet: distance from Hyderabad; room types; outdoor spaces; wellbeing programme; nursing model; family stays | `src/pages/achampet.astro` (`facts`, set `confirmed: true` per item) |
| 5 | LB Nagar: NABH certificate number | `src/pages/lb-nagar.astro`, hero facts |
| 6 | LB Nagar: roles of Dr. Priyanka, Dr. Madhu Vamsi Ganduri and Dr. Raj Kumar | `src/pages/lb-nagar.astro`, `team` |
| 7 | ~~Dr. Anusha's exact title~~ (not needed: removed from About, owner 2026-12-13) | — |
| 8 | Headshot for the leadership team (Dr. A. Uday Kiran) | `src/pages/about.astro` (monogram shows until then) |

## Needed for planned improvements

| # | What | Why |
|---|---|---|
| 9 | Consultation fees (first visit, follow-up, online), therapy and day care fees; insurance and TPA status | Fee on the booking card and a fees page. Today the site says "We confirm the fee when we call you back". |
| 10 | Official award names (e.g. "Excellence in Psychiatry & Mental Health Care" vs "Excellence in Mental Health & Psychiatry"); press coverage links and logo files | One awards list for home and About; a press logo strip |
| 11 | Profiles for every doctor and psychologist who consults at Banjara Hills (name, role, degrees, registration, languages, conditions, photo) | Doctors directory and "Who you will see" on service pages |
| 12 | Photos of the Banjara Hills centre: entrance, reception, consult rooms, day care room, therapy room | Home hero, contact page, service pages |
| 13 | Nearest metro station, landmarks and parking details | Contact page |
| 14 | Grievance officer: response time (name and email are set, D-050) | A short "we reply within …" line on the grievance block |
| 15 | Whether Telugu and Hindi versions are wanted | Language switcher |
| 16 | Medical sign-off on the new text for 10 service pages | `docs/review-thin-service-pages-2026-12-01.md`; the text waits as Sanity drafts |

## Facts the service page drafts rely on (please confirm with Dr. Uday Kiran)

1. CBT for insomnia, trauma-focused CBT, sex therapy and play therapy: which run at Banjara Hills?
2. Admission and day care for bipolar disorder and schizophrenia at Banjara Hills.
3. Memory and ageing care: are brain scans and blood tests done on site or arranged elsewhere?
4. Is there a child psychiatrist, and is there an age range for the child and teen service?
5. "No referral needed" and "Confidential" as hero facts on all 10 pages.
6. Alcohol and drugs FAQ "Can someone come at night?": can the centre take people for psychiatric or addiction care at night?
