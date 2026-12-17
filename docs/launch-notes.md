# Website: launch notes and items waiting on the client

> **Current checklist (14 Nov 2026): [website-pending-2026-11-14.md](website-pending-2026-11-14.md).** This file is the
> history and detail behind it; some statuses below are older.

Status: 2026-11-12. The website is built and live as a hidden preview at https://dporqtu61k0k7.cloudfront.net
(noindex). The domain is attached on AWS and waits for the Hostinger DNS change (A9, D-052).

Launch is blocked until every item in section A is filled in. The CI placeholder check
(`scripts/check-placeholders.mjs`) fails a release while any of them is still visible.
To see the current list: `ALLOW_PLACEHOLDERS=1 node scripts/check-placeholders.mjs`.

---

## A. Details needed from the client

### A1. Branch facts (shown on every page)
| Item | Shown as now | Where to change it |
|---|---|---|
| Address | **done (owner, 2026-12-17, as on the Google Business Profile):** 82-120/120/3, 2nd floor, Nandi Nagar Road, GS Nagar, Nandi Nagar, Banjara Hills, Hyderabad, Telangana 500034; pin 17.4199508, 78.4337035. Was (D-049, D-051): 82-120/120/31, Road No. 14, GS Nagar, Nandi Nagar, Banjara Hills, Hyderabad 500034. Door number as on the GPS-stamped site photo, used as is by the owner's decision | `src/lib/site.ts` → `address` |
| Exact map pin | **done:** 17.4199508, 78.4337035, the Google Business Profile pin (owner, 2026-12-17); "Open in Google Maps" opens the profile itself | `lib/site.ts` → `mapsUrl`, `directionsUrl` |
| Opening hours | **done:** open 24 hours, every day | `lib/site.ts` → `hours` |
| Parking | **done:** parking available at the centre | `lib/site.ts` → `parking` |
| Services at Banjara Hills | **done:** all services in the catalogue | `components/services/catalogue.ts` |
| Social media links | **done (D-051):** Instagram, Facebook, YouTube and LinkedIn of Bharosa Neuro Psychiatry Hospital, as linked from bharosahospitals.com (footer + `sameAs`) | `lib/site.ts` → `social` |

### A2. Fees
| Item | Shown as now | Where |
|---|---|---|
| Consultation fee on the website | **done (D-049):** not printed; the site says the fee is shown when you book online, or the front desk tells you | `lib/site.ts` → `fees.howToKnow` |
| Fee amounts for online booking | **set per doctor (D-051):** each doctor enters their own new-consultation and review fee on *My booking page* in the staff app (admin: *Online booking*). The desk charges the same fee. **Needed before booking opens:** each doctor's fees, hours and listing | staff app → My booking page / Online booking |
| Free review window (days) | **done (D-051):** no free review; a review is a paid visit (window 0) | `settings.review.free_window_days` |
| Pay at booking, or pay at the hospital? | **done:** pay online at booking (D-042, D-043) | — |
| Online booking | **on for Dr. A. Uday Kiran since 2026-12-15 (D-092).** His page shows his next free times; his page, cards and buttons open online booking with him. Every other button opens the request form. **Adding a doctor:** once their booking page in the staff app has hours and fees and their *link name* is the last part of their page address here (e.g. `bela-monica-murmu`), add that name to `PUBLIC_BOOKING_DOCTORS` in `.github/workflows/website.yml`. `PUBLIC_BOOKING_MODE: live` would switch every button, day care and counselling included: only when those can be booked online too | `lib/site.ts` → `booksOnline`, `components/doctors/NextTimes.astro` |
| Online / phone consultations, insurance, referrals | **done (D-049):** all offered; FAQ answers updated | `lib/site.ts` → `serviceFacts` |

### A2b. Service-model facts used by the FAQ hub (D-047)
Shown as visible placeholders in the FAQ hub until answered, from `lib/site.ts` → `openFacts`:
| Item | Shown as now |
|---|---|
| Online / phone consultations: offered? for which visits? | `[Confirm whether online or phone consultations are offered, and for which visits]` |
| Insurance: cashless accepted? which insurers? | `[Confirm whether cashless insurance is accepted, and which insurers]` |
| Referral or admission to LB Nagar, Kothapet, Achampet: how it is arranged | `[Confirm how referral or admission to LB Nagar, Kothapet and Achampet is arranged]` |

Also needed before the related answers can be approved: whether ADHD and autism assessments, CBT and other named
therapies, and a child psychiatrist are available at Banjara Hills (the answers send people to the front desk).

### A3. Doctors
For **each** doctor at Banjara Hills (NMC: facts only):
- full name, degrees, Telangana Medical Council registration number
- languages spoken
- consulting days and hours at Banjara Hills
- a consented, professional portrait photo
- conditions they see (used for the "Doctors who treat …" lists)

Dr. A. Uday Kiran, specifically:
- [x] TMC registration number: TSMC/FMR/35492 (owner, 2026-11-24, from the council's certificate). That
  certificate lists MBBS only (registered 19 Dec 2024); the owner says the MD (Psychiatry) exams are passed and the
  certificate is on the way. **Open:** register the MD with the council as an additional qualification, and correct
  the profile's journey years (MBBS 2008–2014, residency 2014–2016), which do not match the certificate.
- [x] languages: English, Telugu, Hindi
- [x] Banjara Hills consulting hours: every day, 9:00 am – 5:00 pm (owner, 2026-12-15; was 10:00 am – 6:00 pm)
- [x] portrait photo: real photo with his book (owner update list, 2026-12-12; also set in Sanity)
- [ ] signature image (for prescriptions, OP system)

Other doctors: three placeholder files (`src/content/doctors/placeholder-*.md`) are kept but not shown
(`listed: false`, C2). When a doctor is confirmed, fill in the file and set `listed: true`.

### A4. Photos (real, consented only, never AI or stock: CLAUDE.md §10, §21)

**Banjara Hills (done, 2026-12-12):** the four AI stand-ins in `src/assets/facility/` were replaced with the owner's own
photos of the center (home hero, day care band, day care hero and "A typical day", the network card) and a photo grid
on the contact page. Photos were converted to JPG with location data removed.

**Temporary stand-in still to replace, approved by the owner on 2026-11-15 (D-055):**
| Image | Where it shows | Why it is temporary |
|---|---|---|
| `src/assets/branches/lb-nagar/entrance.webp` | LB Nagar hero, network card | an architect's 3D render, not a photo |

The LB Nagar space photos, staff portraits, the building image and the book covers come from the hospital's own
gallery and sites; the owner confirmed consent (D-055). Replace the stand-in above when a real photo is available.
28 pages show image placeholders. Needed, in order of impact:
1. ~~Hero: a consultation room at Banjara Hills~~ (done, 2026-12-12)
2. ~~Dr. A. Uday Kiran portrait~~ (done, 2026-12-12)
3. ~~Day care room~~ (done, 2026-12-12)
4. ~~Reception / waiting area~~ (done, 2026-12-12)
5. Building exterior / entrance (helps people find it)
6. Each other doctor's portrait (when confirmed)
7. Network centres: LB Nagar hospital, Kothapet residence, Achampet (Eternal Home) grounds
8. Blog article cover images (11; optional — articles work without them)

A half-day professional shoot covers items 1–5. Landscape, at least 2400px wide, natural light.
Photos of patients are not used.

### A5. Legal and compliance text
| Item | Shown as now | Where |
|---|---|---|
| Privacy notice (DPDP) | **approved by the owner, 2026-11-13 (D-050)** (DPDP Act 2023 + Rules 2025, MHCA 2017) | `src/pages/privacy.astro` |
| Terms of use | **approved by the owner, 2026-11-13 (D-050)** | `src/pages/terms.astro` |
| Refund & cancellation policy (Razorpay check; includes "nothing is shipped") | **approved by the owner, 2026-11-13 (D-050)**. 24-hour notice and 5–7 working days are in `refundPolicy` | `src/pages/refund-cancellation.astro`, `lib/site.ts` |
| Grievance officer: name, email, phone | **done (D-050):** Grievance Officer, grievance@bharosamindcenter.com, +91 93918 51459. Mailbox created at Hostinger (owner, 2026-11-24). No person named since 2026-12-13 (owner) | `lib/site.ts` → `grievanceOfficer` + `settings.compliance.grievance_officer` |
| Clinical establishment registration no. | not shown. (The Form 20 drug licence sent on 2026-11-24 is Bharosa Pharmacy, Kharmanghat, not this registration and not Banjara Hills: not used.) | footer / about (CLAUDE.md §20) |
| GSTIN, pharmacy licence numbers | not on the website; needed for OP invoices | `settings` |

### A6. Network pages
| Page | Missing | File |
|---|---|---|
| LB Nagar | NABH certificate number `[cert no. — confirm]`; a role `[Role — confirm]`; other `[confirm]` facts | `src/pages/lb-nagar.astro` |
| Kothapet | visiting / programme schedule `[Confirm schedule]`, `[schedule — confirm]` | `src/pages/kothapet.astro` |
| Achampet (Eternal Home) | distance from Hyderabad; room types `[types — confirm]`; amenities (gardens, yoga…) `[confirm]`; property photos | `src/pages/achampet.astro` |
| About | a year `[Year — confirm]` and a title `[confirm title]` | `src/pages/about.astro` |
| Services catalogue | **done (D-049):** all services run at Banjara Hills | `src/components/services/catalogue.ts` |

### A7. Medical review (Dr. A. Uday Kiran)
**Approved by Dr. A. Uday Kiran, relayed by the owner on 2026-11-13 (D-050):** every FAQ, article and service page is
marked approved and dated. Keep his signed copy of the review document on file. The full text is in its own printable review document,
`docs/handoff/website-medical-review.docx` (85 pages, 137 items with Approve / Change / Remove; the 30 points to check
first come first). His sign-off pack, item 9, points to it. The release check fails while any of it is unapproved (D-045):
FAQs and posts have `medicalReview: pending`; service pages have no `reviewedOn`.
- [ ] 10 FAQ answers drafted (`src/content/faqs/`), all `medicalReview: pending`. On approval set
  `medicalReview: approved`. Still open inside them: the fee (`₹[FEE]`) and the free review window
  (`[days — confirm]`) in `consultation-cost.md`; whether day care includes lunch (the answer now says "ask the
  front desk").
- [ ] 3 articles drafted (body, card text, key points, references; `src/content/posts/`), all
  `medicalReview: pending`. On approval set `medicalReview: approved` **and** `reviewedOn` to the real approval
  date (today's preview shows 11 Nov 2026, which is not a real review).
- [ ] Depression page: 3 FAQ answers drafted (medicines for life; therapy only; not getting better).
- [ ] Each of the 17 service pages read (13 + the 4 new D-046 pages: psychiatry consultation, stress and burnout,
  counselling and therapy, second opinion); then set `reviewedBy: dr-a-uday-kiran` and `reviewedOn: <date>` in its
  file (only depression has `reviewedBy` today).
- [ ] **FAQ hub** `/mental-health-faqs/` (D-047): 100 answers, all `medicalReview: pending`. 96 are new
  (`src/content/faqs/hub/`), 4 reuse the answers above. On approval set `medicalReview: approved`,
  `reviewedBy: dr-a-uday-kiran` and `reviewedOn: <date>`; only then the reviewer line and FAQPage JSON-LD appear.
  Answers marked "Clinical + legal/compliance" in the FAQ tracker (#50, #80, #87, #91, #92, #99) also need the legal
  adviser.
- [ ] **8 new articles** (blog calendar weeks 1–4, `src/content/posts/`): first appointment; psychiatrist,
  psychologist or counsellor; stress or burnout; panic attacks; medicine myths; exam stress in teenagers; preparing
  for an ADHD assessment; families of people who drink. Check every reference before approving. While pending,
  articles show `[Awaiting medical review]` instead of a reviewer line.
- [ ] Outcome-promise wording (NMC 2026, CLAUDE.md §4 rule 15), rewritten, awaiting his tick:
  | Was | Now |
  |---|---|
  | "Most people feel better within 6 to 8 weeks…" (depression FAQ) | "It is different for each person. Antidepressants usually take 2 to 6 weeks to start working…" (done in `depression.md`) |
  | "Most people notice a real difference by now" (depression plan) | "We look at what has changed, using the same questions as at the start. If progress is slow, we change the plan." (done) |
  | "until you feel like yourself again" (depression intro) | "…review your progress with you every few weeks, changing the plan when it is needed." (done) |
  | "Appointments this week" (`components/services/ServiceCta.astro`, `components/blog/ArticleBody.astro`) | "Book an appointment or request a call back." (done, D-044) |

### A8. Compliance check needed (before launch)
- [x] **Decided by the owner (D-051): keep** the awards, books and "Featured on" list as a trust signal.
  Was: Founder section on the home page and about/doctor pages lists **awards** (APJ Abdul Kalam Award,
  Vaidya Sree Award 2026), **books** and a **"Featured on"** media list (Suman TV, Prime9, Signature
  Studios, Vaartha, Udyama Bharat). CLAUDE.md says doctor pages list facts only. Confirm with
  Dr. Uday Kiran / compliance whether these may stay under the NMC 2026 guidelines; remove if not.
  Asked as item 10 of his sign-off pack, with a proposal: remove the "Featured on" list and the awards, keep the
  books as plain titles on the About page only, keep the quote. Data: `src/content/doctors/dr-a-uday-kiran.md`
  (`recognition`, `featuredIn`, `books`, `quote`).
- [ ] The site must not say "best", "top", "leading" or "No. 1" (NMC; CLAUDE.md rule 15). The aim of
  being seen as the leading centre in Banjara Hills is met through photos, facts and an easy, fast site.
- [ ] **YouTube player on the home page** ("Hear it from our doctors", `src/components/home/Videos.astro`).
  **Approved by the owner on 2026-11-16 (platform D-057); merged as PR #2.** Items 1–3 below are done; item 4 is open.
  This is an exception to CLAUDE.md rule 1, which bans YouTube embeds. How it is built to keep the footprint small:
  nothing from YouTube loads until a visitor taps play; the covers are frames saved in `src/assets/videos/`
  (`pnpm videos:frames`), served from this site; the player is YouTube's privacy-enhanced mode
  (`youtube-nocookie.com`), which still stores data in the visitor's browser once the video plays.
  If approved:
  1. CloudFront CSP: add `frame-src https://www.youtube-nocookie.com`. Until then the live site blocks the player,
     and a tap shows an empty frame.
  2. CLAUDE.md rule 1: record the exception.
  3. Privacy notice: say that playing a video loads YouTube (Google), which may store data in the browser.
  4. Dr. A. Uday Kiran approves the video captions (`src/content/videos/*.md`, rule 6). **Approved (owner, 2026-11-24).**
  If not approved: change the card to open the video on YouTube instead (a plain link, already the no-JS fallback).

### A9. Domain switch (D-052)
- Done on AWS (2026-11-14): the website's address is `https://www.bharosamindcenter.com` (Hostinger has no ALIAS for
  the bare domain). CloudFront serves www; the bare domain is redirected to www by the app server. Still `noindex`.
- Owner, at Hostinger DNS: `A @` → `13.203.167.97` (replacing the parking `A 2.57.91.91`), `CNAME www` →
  `dporqtu61k0k7.cloudfront.net`. Keep MX, SPF, the `_…` validation and `_domainkey` CNAMEs, `book`.
- At launch (section A empty): `website_noindex = false`, `ci_prod_from_main = false` in `infra/prod.tfvars`, apply.

---

## B. Design review: no bugs found
Reviewed 2026-11-12 at 1440px and 390px (home, services, depression, doctor profile, contact).
No layout bugs, overflow or broken states. Already strong: the concern picker, booking card on service
and doctor pages, crisis line on every page, call-back block, sticky Call / WhatsApp / Book bar on phones.

## C. Design improvements: applied (D-044)
The owner delegated the choice (D-042); all seven are applied.

| # | Change | Applied as |
|---|---|---|
| C1 | **Shorter phone home page** | Phones: all 12 conditions as compact rows, first-visit steps and recognition items as icon-beside-text rows. Desktop unchanged. |
| C2 | **Show Dr. Uday Kiran alone** | `listed` flag on doctors; only he is listed. One wide feature card on home and `/doctors/`; placeholder doctors have no cards or pages until set `listed: true`. |
| C3 | **Even spacing** Doctors → Network → Privacy | Following same-background sections drop their top padding: one gap instead of two. |
| C4 | **Map** | No map image (an embed breaks the no-third-party rule; a drawn map would be fake). A location card (address, landmark, hours, parking, "Get directions", "Open in Google Maps") on home and contact. |
| C5 | **Balance the founder section** | Quote and "Featured on" moved under the recognition cards (still pending A8). |
| C6 | **Trust strip adds hours and address** | From `site.ts` (`hours.short`, street + area). |
| C7 | **Subtle motion** | CSS scroll-driven fade-in per section and header shadow; off with reduced motion and in browsers without scroll timelines; no JavaScript. |

## C8. Premium finish (owner, 2026-11-17)
From a full design review at 1440px and 390px. The owner approved everything except new photography (A4) and a
font change (a serif for large headlines stays an open brand decision).

| Area | Change |
|---|---|
| **Home length** | 16 sections down to 11. "Experience" and "Privacy and family" are one section, so privacy is explained once. While Dr. Uday Kiran is the only listed doctor, the founder section introduces him (portrait, facts, profile link) and the separate doctors section is skipped; it returns with a second listed doctor. "Visit" is folded into the closing panel (address, hours, directions, contacts beside the call-back form). The concern picker moved up, right after the trust strip. |
| **Variety** | Conditions are an editorial list (name, one line, arrow) instead of 12 icon cards, with department links below. Experience is a numbered list beside a sticky heading. The founder section ends with one large quote and recognition as a quiet list. |
| **One radius family** | Buttons are pills, like every chip and filter. Cards stay 20 px, large panels 28 px. |
| **Header** | Five items: Services, Day care, Doctors, Patient guide (first visit, FAQs, articles) and Contact. The menu opens on hover or with the button (keyboard and touch), closes on Escape or a click outside. The phone menu keeps the flat list. |
| **Crisis banner** | Outlined with a red rule and a red Call button, instead of a pink fill that clashed with the yellow panel. Same text, still on every page. |
| **Service pages** | The sidebar stays in view while the article scrolls and has a Request an appointment button; doctors show their photo, not an icon. |
| **States** | Buttons lift slightly on hover and press; cards and photos respond to hover; link arrows move. |
| **Video covers** | Re-cropped to the doctor's head and shoulders, above the captions burnt into the videos (`src/assets/videos/`). `pnpm videos:frames` only fills missing covers, so these stay unless run with `--force`. |
| **Fixes** | Branch-card photos no longer have rounded inner corners; the footer email no longer runs into the next column on phones. |

**Not changed, by rule:** `[confirm]` placeholders stay visible at full size (rule 7) until the facts arrive; the release
check keeps them out of the launch build.
