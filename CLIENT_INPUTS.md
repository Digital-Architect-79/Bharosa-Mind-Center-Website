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
| 6 | ~~LB Nagar: roles of Dr. Priyanka, Dr. Madhu Vamsi Ganduri and Dr. Raj Kumar~~ (Dr. Raj Kumar's role is set; the other two were removed from the site, owner 2026-12-14) | — |
| 7 | ~~Dr. Anusha's exact title~~ (not needed: removed from About, owner 2026-12-13) | — |
| 8 | Headshot for the leadership team (Dr. A. Uday Kiran) | `src/pages/about.astro` (monogram shows until then) |

## Needed for planned improvements

| # | What | Why |
|---|---|---|
| 9 | ~~Consultation fees~~ (decided, owner 2026-12-15: **no prices on the website**, as on other hospitals' sites; fees are shown only in the booking flow, and on the call-back until online booking opens). Still: insurance and TPA status | A line on insurance once confirmed. Booking cards keep saying "We confirm the fee when we call you back" (live booking: "The fee is shown before you pay"). |
| 10 | Official award names (e.g. "Excellence in Psychiatry & Mental Health Care" vs "Excellence in Mental Health & Psychiatry"); press coverage links and logo files | One awards list for home and About; a press logo strip |
| 11 | Profiles for every doctor and psychologist who consults at Banjara Hills (name, role, degrees, registration, languages, conditions, photo) | Doctors directory and "Who you will see" on service pages |
| 12 | ~~Photos of the Banjara Hills centre: reception, consult rooms, day care room, therapy room~~ (37 received 2026-12-14; 21 are on the Gallery page, room by room). Still missing: the building and its entrance from the street, and full-size originals (the 2026-12-14 set are WhatsApp copies, 1280–1600 px) | Gallery, home, contact page, service pages |
| 13 | Nearest metro station, landmarks and parking details | Contact page |
| 14 | Grievance officer: response time (name and email are set, D-050) | A short "we reply within …" line on the grievance block |
| 15 | Whether Telugu and Hindi versions are wanted | Language switcher |
| 16 | Medical sign-off on the new text for 10 service pages | `docs/review-thin-service-pages-2026-12-01.md`; the text waits as Sanity drafts |
| 17 | Medical council registration numbers for Dr. Raghuteja and Dr. J. Anil Reddy (Duty Medical Officer); for Dr. Anil Reddy also his years of experience (the hospital gave 3 years; his CV shows about 1 year 3 months since his 2025 degree) and how his degree should read (his CV: Doctor of Medicine, Bishkek International Medical Institute; the hospital gave MBBS) | LB Nagar team cards on `/lb-nagar/` and `/doctors/` (`src/lib/lb-nagar-team.ts`). Doctor listings show registration (rule 4); Dr. Raj Kumar's and Dr. B. Nikitha Reddy's are shown. Dr. Priyanka, Dr. Madhu Vamsi Ganduri, Dr. Pavan Chandanam and Dr. Rajesh Kumar R were removed from the site (owner, 2026-12-14); Dr. B. Nikitha Reddy was added back the same day |
| 18 | ~~A current, real photo of Dr. Raj Kumar~~ (received and on the site, 2026-12-14). Still: a real photo of Dr. J. Anil Reddy, and matching portraits of the LB Nagar team (one backdrop, one crop) | Dr. J. Anil Reddy's photo (shown on the site until 2026-12-14 as "Anil Kumar") carries a Google Gemini watermark, cropped out of the card |
| 19 | Real photos of the LB Nagar entrance, reception and patient bays, and of the Kothapet rooms and shared spaces | These LB Nagar images are renders, now labelled "Design render". Kothapet "Rooms and shared spaces" is hidden until photos arrive |
| 20 | Dr. Uday Kiran's approval of the revised FAQ answer "How can I contact the centre about appointments?" | The published answer says the centre is not an emergency service, which contradicts the emergency band on every page. The revised answer waits in Sanity as a draft marked pending; publish it with Medical review set to Approved after he signs off |
| 21 | Dr. Uday Kiran's confirmation of the 28 Nov 2026 review date on the newer service pages (ECT, ketamine therapy, snake venom and others), and reviewer lines for the core service pages that show none (anxiety, bipolar, schizophrenia, sleep, trauma, day care, memory and ageing …) | Service pages: the reviewer line appears only with `reviewedBy` and `reviewedOn` set in Sanity |
| 22 | Council registration of Dr. Uday Kiran's MD (Psychiatry), and the correct years for his MBBS and residency | The site shows "MD (Psychiatry)" on the home page, his profile and every reviewer line; the certificate on file lists MBBS only (launch notes A3). His profile timeline still shows MBBS 2008–2014 and residency 2014–2016 |
| 23 | Dr. Uday Kiran's approval of the page-specific text for 37 service pages (short facts, treatment cards, plans, signs, FAQs and "Who you will see") | `docs/review-service-pages-2026-12-14.md`. The text waits in Sanity as unpublished drafts without a review date; on approval set "Reviewed on" and "Reviewed by" on each page, then publish |
| 24 | Role, degrees and registration number for Dr. Akhil Manne and Dr. Prathima (both on the site with name and photo, owner 2026-12-14), and a real photo of Dr. B. Nikitha Reddy (her corridor portrait looks AI-made: the stethoscope does not make physical sense) | LB Nagar team (`src/lib/lb-nagar-team.ts`); a missing field renders as nothing |
| 25 | Bela Monica Murmu (W-14, `/doctors/bela-monica-murmu/`): a consented portrait (her initials show until then), and Dr. Uday Kiran's approval of her areas of focus, therapies, assessments and questions | `docs/review-bela-monica-murmu-2026-12-15.md`. Those four sections wait in her Sanity draft; on approval publish the draft. Her facts, about text, hours, timeline and quote are published |
| 26 | Licence, NABH certificate and registration numbers (client change list 2026-12-15, items 5 and 15) | Home founder section "Licences and accreditation" strip (`src/components/home/Founder.astro`) and the footer. Only "NABH-accredited hospital in LB Nagar" and the legal line show until the numbers arrive |
| 27 | Emergency admission steps (item 2) | Home emergency section (`src/components/home/EmergencyCare.astro`). Pickup areas Banjara Hills, Miyapur and Madhapur are shown; the steps are not |
| 28 | Cashless treatment: which insurers or TPAs, and for which care (item 12) | Home FAQ. The approved insurance answer shows; a cashless answer is added once these details arrive |
| 29 | Bharosa Card: how to get one, any fee, and where the button should go (item 4) | Home "Bharosa Card" section. The button opens WhatsApp for now |
| 30 | Real photos of Kothapet and Eternal Home, Achampet, and of day care group sessions and activity areas (items 10 and Day Care) | Home network cards keep the labelled renders; the day care hero slideshow uses Banjara Hills room photos |
| 31 | Internship details: who can apply, duration, any fee or stipend, certificate, and who reviews applications (item 18) | `/internship/`. Applications go to the Mind Center WhatsApp number |
| 32 | ~~Dr. A. Uday Kiran's approval of the three new assessment lines: IQ assessment, Personality assessment, Personality development (item 7)~~ (approved, confirmed by the owner 2026-12-15) | Home "Counselling and assessments" (`src/components/home/Assessments.astro`) |

## Facts the service page drafts rely on (please confirm with Dr. Uday Kiran)

1. CBT for insomnia, trauma-focused CBT, sex therapy and play therapy: which run at Banjara Hills?
2. Admission and day care for bipolar disorder and schizophrenia at Banjara Hills.
3. Memory and ageing care: are brain scans and blood tests done on site or arranged elsewhere?
4. Is there a child psychiatrist, and is there an age range for the child and teen service?
5. "No referral needed" and "Confidential" as hero facts on all 10 pages.
6. Alcohol and drugs FAQ "Can someone come at night?": can the centre take people for psychiatric or addiction care at night?
