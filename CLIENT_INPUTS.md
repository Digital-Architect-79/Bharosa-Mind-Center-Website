# Client inputs

Values the website needs from the owner. Until a value arrives, the element that needs it is **hidden**, never shown in
brackets (site audit, 2026-12-01). The build fails if a bracketed placeholder ever reaches a page
(`scripts/content-guard.mjs`). When a value arrives, add it where the "Where" column says and delete the row.

## Hidden until confirmed

| # | What | Where it shows once filled in |
|---|---|---|
| 1 | ~~App Store and Play Store links for the Bharosa app~~ (from bharosaconnect.com, 2026-12-17: "Bharosa: Talk to a Clinician") | In the footer (`site.app`). The highlight `03-bharosa-app` stays off with the home "What's new" section. The old app links on bharosahospitals.com's "What's new" page are dead (404) |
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
| 10 | Official award names (e.g. "Excellence in Psychiatry & Mental Health Care" vs "Excellence in Mental Health & Psychiatry"); press coverage links and logo files. **2026-12-17, from bharosahospitals.com:** the Times award is "Times Health Excellence Award 2026, Excellence in Neuro Psychiatry" (done); interview links for Suman TV, Signature Studios, LS360 TV and Poora Local TV (done, About page). Still open: the Kalam award's exact name (the site writes "Dr. APJ Abdul Kalam Award – Mental Health & Psychiatry"), a Prime9 link, and logo files (the site has only 88 px thumbnails) | One awards list for home and About; a press logo strip |
| 11 | Profiles for every doctor and psychologist who consults at Banjara Hills (name, role, degrees, registration, languages, conditions, photo) | Doctors directory and "Who you will see" on service pages |
| 12 | ~~Photos of the Banjara Hills centre: reception, consult rooms, day care room, therapy room~~ (37 received 2026-12-14; 21 are on the Gallery page, room by room). Still missing: the building and its entrance from the street, and full-size originals (the 2026-12-14 set are WhatsApp copies, 1280–1600 px) | Gallery, home, contact page, service pages |
| 13 | ~~Nearest metro station, landmarks and parking details~~ (2026-12-17, from OpenStreetMap: Road No. 5 Jubilee Hills, Blue Line, about 1.6 km; near Asha Hospital, Nandi Nagar bus stop, Banjara Hills Police Station) | Location card on the contact page (`site.gettingHere`) |
| 14 | ~~Grievance officer: response time~~ (done, owner, 2026-12-17: reachable 10 am to 6 pm, shown on the privacy notice) | — |
| 15 | Telugu and Hindi versions of the site: **wanted** (owner, 2026-12-17). Needs a plan: who translates, and Dr. Uday Kiran's approval of the translated medical text | A language switcher and translated pages |
| 16 | ~~Medical sign-off on the new text for 10 service pages~~ (approved by Dr. Uday Kiran, published 2026-12-17) | — |
| 17 | Medical council registration numbers for Dr. Raghuteja and Dr. J. Anil Reddy (Duty Medical Officer); for Dr. Anil Reddy also his years of experience (the hospital gave 3 years; his CV shows about 1 year 3 months since his 2025 degree) and how his degree should read (his CV: Doctor of Medicine, Bishkek International Medical Institute; the hospital gave MBBS) | LB Nagar team cards on `/lb-nagar/` and `/doctors/` (`src/lib/lb-nagar-team.ts`). Doctor listings show registration (rule 4); Dr. Raj Kumar's and Dr. B. Nikitha Reddy's are shown. Dr. Priyanka, Dr. Madhu Vamsi Ganduri, Dr. Pavan Chandanam and Dr. Rajesh Kumar R were removed from the site (owner, 2026-12-14); Dr. B. Nikitha Reddy was added back the same day |
| 18 | ~~A current, real photo of Dr. Raj Kumar~~ (received and on the site, 2026-12-14). Still: a real photo of Dr. J. Anil Reddy, and matching portraits of the LB Nagar team (one backdrop, one crop) | Dr. J. Anil Reddy's photo (shown on the site until 2026-12-14 as "Anil Kumar") carries a Google Gemini watermark, cropped out of the card |
| 19 | Real photos of the LB Nagar entrance, reception and patient bays, and of the Kothapet rooms and shared spaces. **2026-12-17:** the reception render is replaced by the real waiting hall from bharosahospitals.com; that site has no real photo of the entrance, the reception desk or the patient bays (its building, lobby and room pictures are renders) | The entrance and patient bays are still renders, labelled "Design render". Kothapet "Rooms and shared spaces" is hidden until photos arrive |
| 20 | ~~Dr. Uday Kiran's approval of the revised FAQ answer "How can I contact the centre about appointments?"~~ (approved, published 2026-12-17) | — |
| 21 | ~~Review dates and reviewer lines on the service pages~~ (done 2026-12-17: every service page shows "Reviewed by Dr. A. Uday Kiran", 17 Dec 2026) | — |
| 22 | Council registration of Dr. Uday Kiran's MD (Psychiatry), and the correct years for his MBBS and residency | The site shows "MD (Psychiatry)" on the home page, his profile and every reviewer line; the certificate on file lists MBBS only (launch notes A3). His profile timeline still shows MBBS 2008–2014 and residency 2014–2016 |
| 23 | ~~Dr. Uday Kiran's approval of the page-specific text for 37 service pages~~ (approved, published 2026-12-17 with the owner's answers below applied) | — |
| 24 | Degrees and registration number for Dr. Akhil Manne (role: Duty Medical Officer, owner, 2026-12-17); degrees and registration number for Prathima (Psychologist, not a doctor, owner, 2026-12-17); a real photo of Dr. B. Nikitha Reddy (her corridor portrait looks AI-made) | LB Nagar team (`src/lib/lb-nagar-team.ts`); a missing field renders as nothing |
| 25 | Bela Monica Murmu (W-14, `/doctors/bela-monica-murmu/`): ~~a consented portrait~~ (sent by the owner and on the site, 2026-12-20), and Dr. Uday Kiran's approval of her areas of focus, therapies, assessments and questions | `docs/review-bela-monica-murmu-2026-12-15.md`. Those four sections wait in her Sanity draft; on approval publish the draft. Her facts, about text, hours, timeline and quote are published |
| 26 | Licence, NABH certificate and registration numbers (client change list 2026-12-15, items 5 and 15) | Home founder section "Licences and accreditation" strip (`src/components/home/Founder.astro`) and the footer. Only "NABH-accredited hospital in LB Nagar" and the legal line show until the numbers arrive |
| 27 | ~~Emergency admission steps~~ (done, owner, 2026-12-17: call either 24-hour line; both numbers are on the home emergency section) | — |
| 28 | Insurance: the owner thinks no insurance or cashless treatment is offered (owner, 2026-12-17). **Confirm**, because the site's FAQ answers today say many policies are accepted (`src/lib/site.ts` → `serviceFacts.insurance`) | FAQ answers about insurance |
| 29 | ~~Bharosa Card: how to get one~~ (done, owner, 2026-12-17: given at the front desk at the first visit). Still open: any fee | Home "Bharosa Card" section |
| 30 | Real photos of Kothapet and Eternal Home, Achampet, and of day care group sessions and activity areas (items 10 and Day Care) | Home network cards keep the labelled renders; the day care hero slideshow uses Banjara Hills room photos |
| 31 | Internship details: who can apply, duration, any fee or stipend, certificate (the hospital replies to applicants by email, owner, 2026-12-17; the form now requires an email address) | `/internship/` |
| 32 | ~~Dr. A. Uday Kiran's approval of the three new assessment lines: IQ assessment, Personality assessment, Personality development (item 7)~~ (approved, confirmed by the owner 2026-12-15) | Home "Counselling and assessments" (`src/components/home/Assessments.astro`) |
| 33 | Dr. Rahul Patley (W-15, 2026-12-18): his consulting days and hours at Banjara Hills, and the two book covers. ~~His medical registration number~~ (Andhra Pradesh Medical Council, from the owner 2026-12-29). ~~A consented portrait~~ (from the owner’s Figma file, on the site 2026-12-21). The conditions he treats were approved by the owner and published on 2026-12-18 | `/doctors/dr-rahul-patley/`; a missing fact renders as nothing, the covers show the visible placeholder |
| 34 | New Mind Center phone and WhatsApp number +91 63010 47730 (owner, 2026-12-21; it replaces +91 93918 51459). Still to change by hand: the Google Business Profile, and any other listing that shows the old number | Website: `src/lib/site.ts`, the Banjara Hills branch and two articles (also in Sanity). LB Nagar’s +91 95050 58886 is unchanged |
| 35 | 90-day programme (W-17, owner approved 2026-12-22): photos of the dining area and the yoga or activity room (drawings until then), and five facts to confirm: the last two phases (days 46–75 and 76–90, a doctor to check), the duty medical officer's hours, where gym and sports happen, the family visiting rule, and that no attendant is needed and toiletries are provided (both taken from LB Nagar's page) | `src/components/programme/` (Journey, Team, Included, the FAQ in `src/pages/services/90-day-programme.astro`) |

## Facts the service pages rely on (answered by the owner, 2026-12-17)

1. CBT for insomnia, trauma-focused CBT, sex therapy and play therapy all run at Banjara Hills.
2. Admission and day care for bipolar disorder and schizophrenia are available at Banjara Hills.
3. Brain scans and blood tests are available.
4. Children and teens of any age are seen.
5. "No referral needed" is no longer shown as a headline fact; "Confidential" stays.
6. The centre takes people at night too.
